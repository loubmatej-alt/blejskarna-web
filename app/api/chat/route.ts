import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { answerFromKnowledge } from "@/lib/chat";

const messageSchema = z.object({ message: z.string().trim().min(2).max(500) });
const attempts = new Map<string, { count: number; reset: number }>();

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > 2_048) return NextResponse.json({ error: "Dotaz je příliš velký." }, { status: 413 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const current = attempts.get(ip);
  if (current && current.reset > now && current.count >= 30) return NextResponse.json({ error: "Pro tuto chvíli už bylo dotazů příliš. Zkuste to prosím za pár minut." }, { status: 429 });
  attempts.set(ip, !current || current.reset <= now ? { count: 1, reset: now + 10 * 60_000 } : { ...current, count: current.count + 1 });

  try {
    const body: unknown = await request.json();
    const parsed = messageSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Napište prosím krátkou otázku do 500 znaků." }, { status: 400 });
    return NextResponse.json(answerFromKnowledge(parsed.data.message));
  } catch {
    return NextResponse.json({ error: "Dotaz se nepodařilo zpracovat. Zkuste to prosím znovu." }, { status: 400 });
  }
}
