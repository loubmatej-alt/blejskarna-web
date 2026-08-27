"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, FileImage, ImagePlus, LoaderCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChangeEvent, useState } from "react";
import { useForm } from "react-hook-form";
import { handoverWindows, inquiryServices, pickupTimes } from "@/content/services";
import { InquiryData, inquirySchema } from "@/lib/inquiry";

const field = (error?: string) => error ? <span className="field-error"><AlertCircle size={15} />{error}</span> : null;

export function InquiryForm() {
  const params = useSearchParams();
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [selectedPhotos, setSelectedPhotos] = useState<File[]>([]);
  const [photoError, setPhotoError] = useState("");
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<InquiryData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { service: params.get("sluzba") || "", privacy: false, marketing: false, petHair: false, website: "" },
  });
  const handoverDate = watch("handoverDate");
  const handoverWindow = watch("handoverWindow");

  const onSubmit = async (data: InquiryData, event?: React.BaseSyntheticEvent) => {
    setServerError("");
    const form = new FormData(event?.target as HTMLFormElement);
    for (const [key, value] of Object.entries(data)) if (typeof value === "boolean") form.set(key, String(value));
    const response = await fetch("/api/poptavka", { method: "POST", body: form });
    if (response.ok) return router.push("/dekujeme");
    const body = await response.json().catch(() => ({}));
    setServerError(body.error || "Požadavek se nepodařilo odeslat. Zkuste to prosím znovu nebo nám zavolejte.");
  };

  const onPhotosChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    const invalid = files.find((file) => !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024);
    if (files.length > 3 || invalid) {
      event.target.value = "";
      setSelectedPhotos([]);
      setPhotoError(files.length > 3 ? "Vyberte nejvýše 3 fotografie." : "Každá fotografie musí být JPG, PNG nebo WEBP a mít nejvýše 5 MB.");
      return;
    }
    setPhotoError("");
    setSelectedPhotos(files);
  };

  const formatSize = (bytes: number) => bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} kB` : `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;

  return <form id="poptavkovy-formular" className="inquiry-form" onSubmit={handleSubmit(onSubmit)} noValidate encType="multipart/form-data">
    <div className="form-section"><span className="form-step">01</span><div><h2>Kontakt na vás</h2><p>Abychom se mohli ozvat s potvrzením nebo návrhem jiného termínu.</p></div></div>
    <div className="form-grid">
      <label>Jméno a příjmení *<input autoComplete="name" {...register("name")} />{field(errors.name?.message)}</label>
      <label>Telefon *<input type="tel" autoComplete="tel" placeholder="+420 601 006 076" {...register("phone")} />{field(errors.phone?.message)}</label>
      <label className="span-2">E-mail *<input type="email" autoComplete="email" {...register("email")} />{field(errors.email?.message)}</label>
    </div>
    <div className="form-section"><span className="form-step">02</span><div><h2>Auto a služba</h2><p>Vyberte službu. Doplňky můžete napsat do poznámky.</p></div></div>
    <div className="form-grid">
      <label>Požadovaná služba *<select {...register("service")}><option value="">Vyberte službu</option>{inquiryServices.map((s) => <option value={s.id} key={s.id}>{s.name} – {s.price}</option>)}</select>{field(errors.service?.message)}</label>
      <label>Značka a model vozidla *<input placeholder="Např. Škoda Octavia" {...register("vehicle")} />{field(errors.vehicle?.message)}</label>
      <label>Velikost vozu<select {...register("vehicleSize")}><option value="">Nevím / neuvedeno</option><option>běžný osobní vůz</option><option>vyšší třída / SUV / MPV / crossover / pick-up</option><option>VAN / offroad</option></select></label>
      <label>Míra znečištění<select {...register("dirtLevel")}><option value="">Nevím / běžné</option><option>lehké</option><option>střední</option><option>silné</option></select></label>
      <label className="check span-2"><input type="checkbox" {...register("petHair")} /> Ve voze jsou zvířecí chlupy</label>
    </div>
    <div className="form-section"><span className="form-step">03</span><div><h2>Kdy se vám to hodí?</h2><p>Jde o návrh. Kapacitu a délku práce nejdřív prověříme.</p></div></div>
    <div className="form-grid">
      <label>Datum předání *<input type="date" min={new Date().toISOString().split("T")[0]} {...register("handoverDate")} />{field(errors.handoverDate?.message)}</label>
      <label>Časové okno předání *<select {...register("handoverWindow")}><option value="">Vyberte čas</option>{handoverWindows.map((t) => <option key={t}>{t}</option>)}</select>{field(errors.handoverWindow?.message)}</label>
      <label>Datum vyzvednutí *<input type="date" min={new Date().toISOString().split("T")[0]} {...register("pickupDate")} />{field(errors.pickupDate?.message)}</label>
      <label>Nejzazší čas vyzvednutí *<select {...register("pickupTime")}><option value="">Vyberte čas</option>{pickupTimes.map((t) => <option key={t}>{t}</option>)}</select>{field(errors.pickupTime?.message)}</label>
    </div>
    {handoverDate && handoverWindow && <div className="availability-note" role="status" aria-live="polite"><CheckCircle2 /><p><strong>Super, termín máme zaznamenaný!</strong><br />Teď už jen ověříme kapacitu a následně vám ho potvrdíme telefonicky nebo e-mailem.</p></div>}
    <div className="form-section"><span className="form-step">04</span><div><h2>Ještě něco?</h2><p>Fotografie nám pomůžou odhadnout rozsah. Nejsou povinné.</p></div></div>
    <label>Poznámka<textarea rows={5} placeholder="Doplňkové služby, stav vozu nebo vaše přání…" {...register("note")} />{field(errors.note?.message)}</label>
    <label className={`upload${selectedPhotos.length ? " has-files" : ""}`}><ImagePlus /><span><strong>{selectedPhotos.length ? "Změnit vybrané fotografie" : "Přiložit fotografie"}</strong><small>Nejvýše 3 soubory JPG, PNG nebo WEBP, každý do 5 MB.</small></span><input type="file" name="photos" accept="image/jpeg,image/png,image/webp" multiple onChange={onPhotosChange} /></label>
    {photoError && <div className="upload-error" role="alert"><AlertCircle />{photoError}</div>}
    {selectedPhotos.length > 0 && <div className="upload-success" role="status" aria-live="polite"><div className="upload-success-head"><CheckCircle2 /><strong>{selectedPhotos.length === 1 ? "Fotografie je připravená k odeslání" : `${selectedPhotos.length} fotografie jsou připravené k odeslání`}</strong></div><ul>{selectedPhotos.map((file) => <li key={`${file.name}-${file.lastModified}`}><FileImage /><span title={file.name}>{file.name}</span><small>{formatSize(file.size)}</small></li>)}</ul></div>}
    <label className="honeypot" aria-hidden="true">Web<input tabIndex={-1} autoComplete="off" {...register("website")} /></label>
    <label className="check privacy"><input type="checkbox" {...register("privacy")} /><span>Beru na vědomí <a href="/ochrana-osobnich-udaju" target="_blank">zásady ochrany osobních údajů</a> pro vyřízení této poptávky. *</span></label>{field(errors.privacy?.message)}
    <label className="check marketing-consent"><input type="checkbox" {...register("marketing")} /><span>Chci občas dostat e-mailem novinky, akce a nabídky Blejskárny. Souhlas je dobrovolný a můžu ho kdykoli odvolat.</span></label>
    <div className="form-notice"><CheckCircle2 /><p><strong>Tohle ještě není rezervace.</strong><br />Odesláním formuláře nevzniká závazná rezervace. Termín vám potvrdíme telefonicky nebo e-mailem.</p></div>
    {serverError && <div className="server-error" role="alert">{serverError}</div>}
    <button className="button button-large submit" disabled={isSubmitting}>{isSubmitting ? <><LoaderCircle className="spin" /> Odesílám…</> : "Odeslat požadavek"}</button>
  </form>;
}
