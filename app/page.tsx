import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Car, Check, Clock3, MapPin, ParkingCircle, Phone, Sparkles } from "lucide-react";
import { GoogleReviewsBanner } from "@/components/GoogleReviewsBanner";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { SectionTitle } from "@/components/SectionTitle";
import { ServiceCards } from "@/components/ServiceCards";
import { FaqSection } from "@/components/FaqSection";
import { StructuredData } from "@/components/StructuredData";
import { contact } from "@/content/contact";
import { openingHours } from "@/content/opening-hours";
import { beforeAfterProjects } from "@/content/projects";
import { getFaqStructuredData } from "@/lib/structured-data";

export default function Home() {
  return <>
    <StructuredData data={getFaqStructuredData()} />
    <section className="hero hero-v2">
      <Image className="hero-v2-image" src="/photos/hero-mustang-handwash.png" alt="Ruční mytí černého klasického Fordu Mustang houbou" fill priority sizes="100vw" />
      <div className="hero-v2-shade" />
      <div className="container hero-v2-content">
        <div className="hero-copy hero-v2-copy"><div className="hero-wordmark" aria-label="Blejskárna Štatl, Brno"><span className="hero-wordmark-script">Blejskárna</span><span className="hero-wordmark-statl">ŠTATL</span><span className="hero-wordmark-city">Brno</span></div><h1><span className="hero-seo-kicker">Ruční mytí aut Brno</span><span className="hero-claim-line">Chytni</span><em className="hero-claim-line">blejsk.</em></h1><h2>Ruční mytí a péče o auto <mark>v centru Brna.</mark></h2><p>Interiér, exteriér a kompletní péče o váš vůz v podzemních garážích IBC na ulici Příkop.</p><div className="hero-actions"><Link href="/kontakt" className="button button-large">Poptat termín <ArrowRight /></Link><Link href="/cenik" className="button button-large button-outline">Zobrazit ceník</Link></div></div>
      </div>
      <div className="container hero-info-bar"><a href={contact.directionsUrl} target="_blank" rel="noreferrer"><MapPin /> <b>Příkop 4</b><small>Spustit trasu</small></a><span className="hero-contact-fact"><Phone /> <b><a href={contact.phoneHref}>{contact.phone}</a></b><small><a href={contact.whatsapp} target="_blank" rel="noreferrer">Napsat na WhatsApp</a></small></span><span><Clock3 /> <b>Po–Pá 7:00–17:00</b><small>So dle domluvy</small></span><span><ParkingCircle /> <b>Podzemní garáže IBC</b><small>Výjezd zdarma</small></span></div>
    </section>

    <section id="sluzby" className="section home-services">
      <div className="service-photo-accent service-photo-accent-left" aria-hidden="true"><Image src="/photos/pred-po/img18-po-enhanced.jpg" alt="" fill sizes="360px" /></div>
      <div className="service-photo-accent service-photo-accent-right" aria-hidden="true"><Image src="/photos/pred-po/img20-po-enhanced.jpg" alt="" fill sizes="420px" /></div>
      <div className="container"><SectionTitle eyebrow="Co pro vás uděláme" title="Péče podle toho, co auto potřebuje" text="Tři jasné balíčky a navazující detailing. Ceny odpovídají aktuálnímu ceníku od 1. července 2026." /><ServiceCards compact /></div>
    </section>

    <GoogleReviewsBanner />

    <section className="section section-dark"><div className="container"><div className="split-heading"><SectionTitle light eyebrow="Skutečná práce" title="Rozdíl, který je vidět" text="Žádné fotobanky. Jen skutečná auta, která prošla Blejskárnou." /><p className="note-card">Posuňte jezdcem a porovnejte stav před a po ruční péči.</p></div><div className="ba-home-grid">{beforeAfterProjects.slice(0, 3).map((project) => <BeforeAfterSlider key={project.beforeSrc} {...project} />)}</div><div className="realizations-action"><Link href="/realizace" className="button button-light">Další realizace <ArrowRight /></Link></div></div></section>

    <section className="section process"><div className="container"><SectionTitle eyebrow="Bez zmatků" title="Jak to probíhá" /><div className="steps">{[
      ["01", "Vyberete službu", "Ve formuláři navrhnete, kdy můžete auto přivézt a vyzvednout."], ["02", "Prověříme kapacitu", "Zkontrolujeme požadavek a čas potřebný pro vaše auto."], ["03", "Potvrdíme termín", "Ozveme se telefonicky nebo e-mailem. Až potom termín platí."], ["04", "Předáte nám klíče", "Přivezete auto do garáží IBC a po dokončení si ho vyzvednete."],
    ].map(([n, title, text]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="reservation-warning"><CalendarCheck /><p><strong>Poptávka není automatická rezervace.</strong> Termín je platný až po našem potvrzení.</p></div></div></section>

    <section className="section reasons"><div className="container reasons-grid"><div><SectionTitle eyebrow="Proč sem" title="V centru. Ručně. Poctivě." /><div className="reason-list">{[[MapPin, "Brno-střed", "Najdete nás přímo v podzemních garážích IBC na Příkopě."], [Sparkles, "Ruční péče", "Každý z uvedených kroků děláme ručně, žádný automatický tunel."], [Car, "Přehledný výběr", "Tři hlavní balíčky a jasně rozepsané doplňkové služby."], [Phone, "Osobní domluva", "Požadavek vždy prověříme a termín společně potvrdíme."]].map(([Icon, t, p]) => { const I = Icon as typeof Check; return <div key={String(t)}><I /><div><h3>{String(t)}</h3><p>{String(p)}</p></div></div>; })}</div></div><div className="reasons-image"><Image src="/photos/realizace-6.jpg" alt="Vyčištěný interiér vozu v Blejskárně" fill sizes="(max-width: 900px) 100vw, 45vw" /><span>Ruční<br />šichta.</span></div></div></section>

    <FaqSection />

    <section className="section location-preview"><div className="container location-grid"><div className="location-image"><Image src="/photos/vjezd-ibc.png" alt="Vjezd do podzemních garáží IBC na Příkopě" fill sizes="(max-width: 900px) 100vw, 50vw" /></div><div><SectionTitle eyebrow="Jak k nám" title="Dolů do garáží IBC" text="Na ulici Příkop odbočte k podzemním garážím IBC, pokračujte za závoru a uvnitř sledujte značení Blejskárny." /><div className="parking-free-note"><ParkingCircle /><div><strong>Parkování máte zdarma</strong><p>U vjezdu si vezměte parkovací lístek. Při odjezdu z Blejskárny parkovné neplatíte.</p></div></div><a className="location-address" href={contact.directionsUrl} target="_blank" rel="noreferrer"><MapPin /><address>{contact.street}<br />{contact.postalCity}</address><span>Naplánovat trasu <ArrowRight /></span></a><div className="hours-mini">{openingHours.map((x) => <span key={x.days}>{x.days}<strong>{x.hours}</strong></span>)}</div><div className="button-row"><Link href="/jak-k-nam" className="button">Podrobná cesta</Link><a href={contact.directionsUrl} target="_blank" rel="noreferrer" className="button button-outline">Spustit trasu</a></div></div></div></section>
    <section className="final-cta"><div className="container"><span className="eyebrow light">Tak co?</span><h2>Dopřejte autu<br /><em>pořádný blejsk.</em></h2><div><Link href="/kontakt" className="button button-light button-large">Poptat termín <ArrowRight /></Link><a href={contact.phoneHref} className="button button-ghost button-large"><Phone /> Zavolat</a></div></div></section>
  </>;
}
