import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { inquirySchema } from "@/lib/inquiry";

const attempts = new Map<string, { count: number; reset: number }>();
const MAX_FILES = 3;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const MAX_REQUEST_SIZE = 16 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

function escapeHtml(value: string) { return value.replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]!)); }
function safeFilename(value: string) { return value.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 120) || "fotografie"; }
function hasValidImageSignature(type: string, content: Buffer) {
  if (type === "image/jpeg") return content.length >= 3 && content[0] === 0xff && content[1] === 0xd8 && content[2] === 0xff;
  if (type === "image/png") return content.length >= 8 && content.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (type === "image/webp") return content.length >= 12 && content.toString("ascii", 0, 4) === "RIFF" && content.toString("ascii", 8, 12) === "WEBP";
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_SIZE) return NextResponse.json({ error: "Celá poptávka je příliš velká. Zmenšete prosím fotografie." }, { status: 413 });
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0] || "unknown";
    const now = Date.now();
    const current = attempts.get(ip);
    if (current && current.reset > now && current.count >= 5) return NextResponse.json({ error: "Příliš mnoho požadavků. Zkuste to prosím později." }, { status: 429 });
    attempts.set(ip, !current || current.reset <= now ? { count: 1, reset: now + 15 * 60_000 } : { ...current, count: current.count + 1 });

    const form = await request.formData();
    if (String(form.get("website") || "")) return NextResponse.json({ ok: true });
    const parsed = inquirySchema.safeParse({
      name: form.get("name"), phone: form.get("phone"), email: form.get("email"), service: form.get("service"), vehicle: form.get("vehicle"),
      vehicleSize: form.get("vehicleSize") || undefined, dirtLevel: form.get("dirtLevel") || undefined, handoverDate: form.get("handoverDate"),
      handoverWindow: form.get("handoverWindow"), pickupDate: form.get("pickupDate"), pickupTime: form.get("pickupTime"),
      petHair: form.get("petHair") === "true" || form.get("petHair") === "on", note: form.get("note") || undefined, privacy: form.get("privacy") === "true" || form.get("privacy") === "on", marketing: form.get("marketing") === "true" || form.get("marketing") === "on", website: "",
    });
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Zkontrolujte zadané údaje." }, { status: 400 });

    const files = form.getAll("photos").filter((item): item is File => item instanceof File && item.size > 0);
    if (files.length > MAX_FILES) return NextResponse.json({ error: "Můžete přiložit nejvýše 3 fotografie." }, { status: 400 });
    const attachments: Array<{ filename: string; content: Buffer }> = [];
    for (const file of files) {
      if (file.size > MAX_FILE_SIZE || !ALLOWED.has(file.type)) return NextResponse.json({ error: "Fotografie musí být JPG, PNG nebo WEBP a mít nejvýše 5 MB." }, { status: 400 });
      const content = Buffer.from(await file.arrayBuffer());
      if (!hasValidImageSignature(file.type, content)) return NextResponse.json({ error: "Jedna z příloh není platný obrázek JPG, PNG nebo WEBP." }, { status: 400 });
      attachments.push({ filename: safeFilename(file.name), content });
    }

    const recipient = process.env.INQUIRY_RECIPIENT_EMAIL;
    const from = process.env.EMAIL_FROM;
    const key = process.env.RESEND_API_KEY;
    if (!recipient || !from || !key) {
      if (process.env.NODE_ENV === "development") { console.info("[Poptávka DEV] Validní anonymizovaný požadavek přijat; e-mail není nakonfigurován."); return NextResponse.json({ ok: true }); }
      return NextResponse.json({ error: "Odesílání e-mailu není nakonfigurováno. Zavolejte nám prosím." }, { status: 503 });
    }
    const d = parsed.data;
    const resend = new Resend(key);
    const receivedAt = new Intl.DateTimeFormat("cs-CZ", { dateStyle: "long", timeStyle: "medium", timeZone: "Europe/Prague" }).format(new Date());
    const rows = [["Zákazník", d.name], ["Telefon", d.phone], ["E-mail", d.email], ["Služba", d.service], ["Vozidlo", d.vehicle], ["Velikost", d.vehicleSize || "neuvedeno"], ["Předání", `${d.handoverDate}, ${d.handoverWindow}`], ["Vyzvednutí", `${d.pickupDate}, nejpozději ${d.pickupTime}`], ["Znečištění", d.dirtLevel || "neuvedeno"], ["Zvířecí chlupy", d.petHair ? "ano" : "ne"], ["Poznámka", d.note || "—"], ["Akční e-maily", d.marketing ? "ANO – zákazník udělil dobrovolný souhlas" : "NE"], ["Přijato", receivedAt]];
    const html = `<h1>Nová poptávka</h1><table>${rows.map(([k, v]) => `<tr><th align="left">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join("")}</table><p>Odesláním nevznikla potvrzená rezervace.</p>`;
    const result = await resend.emails.send({ from, to: recipient, replyTo: d.email, subject: `Nová poptávka – ${d.service} – ${d.handoverDate}`, html, attachments });
    if (result.error) {
      console.error("[Poptávka] Resend odmítl zprávu:", result.error.name, result.error.statusCode);
      if (result.error.statusCode === 403) return NextResponse.json({ error: "Testovací účet Resendu nemůže poslat e-mail na tuto adresu. Ověřte v Resendu vlastní doménu nebo použijte adresu vlastníka účtu." }, { status: 502 });
      throw new Error("Resend delivery failed");
    }
    const marketingNote = d.marketing ? `<p>Zároveň jsme zaznamenali váš dobrovolný souhlas se zasíláním novinek a akcí Blejskárny. Souhlas můžete kdykoli odvolat odpovědí na tento e-mail nebo na adrese blejskarnastatl@gmail.com.</p>` : "";
    const confirmation = await resend.emails.send({ from, to: d.email, replyTo: recipient, subject: "Poptávku jsme přijali – Blejskárna Štatl", html: `<p>Dobrý den, ${escapeHtml(d.name)},</p><p>požadavek jsme přijali. Termín zatím není potvrzený. Ozveme se vám po kontrole kapacity.</p>${marketingNote}<p>Blejskárna Štatl</p>` });
    if (confirmation.error) console.error("[Poptávka] Potvrzení zákazníkovi se nepodařilo:", confirmation.error.name, confirmation.error.statusCode);
    return NextResponse.json({ ok: true });
  } catch (error) { console.error("[Poptávka] Odeslání selhalo:", error instanceof Error ? error.message : "neznámá chyba"); return NextResponse.json({ error: "Požadavek se nepodařilo bezpečně odeslat. Zkuste to prosím znovu." }, { status: 500 }); }
}
