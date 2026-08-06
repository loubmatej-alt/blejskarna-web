import Image from "next/image";
import Link from "next/link";
import { contact } from "@/content/contact";
import { openingHours } from "@/content/opening-hours";

export function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Image src="/brand/logo.svg" alt="Blejskárna Štatl" width={180} height={88} /><p className="footer-claim">Poctivá ruční šichta na tvý káře.</p></div>
      <div><h2>Kontakt</h2><a className="footer-address" href={contact.directionsUrl} target="_blank" rel="noreferrer"><address>{contact.street}<br />{contact.postalCity}</address><span>Naplánovat trasu</span></a><a href={contact.phoneHref}>{contact.phone}</a><a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a href={`mailto:${contact.email}`}>{contact.email}</a></div>
      <div><h2>Otvíračka</h2>{openingHours.map((item) => <p key={item.days}>{item.days}: <strong>{item.hours}</strong></p>)}</div>
      <div><h2>Rychlé odkazy</h2><Link href="/cenik">Ceník</Link><Link href="/kontakt">Poptat termín</Link><Link href="/ochrana-osobnich-udaju">Ochrana osobních údajů</Link><div className="footer-socials"><a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram Blejskárny" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle className="social-dot" cx="17.4" cy="6.7" r="1" /></svg></a><a href={contact.facebook} target="_blank" rel="noreferrer" aria-label="Facebook Blejskárny" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.2 8.2V6.7c0-.7.5-.9 1-.9h2.6V2.1L14.6 2C11.3 2 10 4 10 6.4v1.8H7v4.2h3V22h4.2v-9.6h3.2l.6-4.2h-3.8Z" /></svg></a></div></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} {contact.name}</span><span>IČO {contact.ico} · DIČ {contact.dic}</span></div>
  </footer>;
}
