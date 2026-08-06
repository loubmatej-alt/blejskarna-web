import { ArrowRight, CarFront, Check, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { homepageServices, services } from "@/content/services";

export function ServiceCards({ compact = false }: { compact?: boolean }) {
  const icons = { interier: Sparkles, komplet: ShieldCheck, exterier: CarFront, detailing: ShieldCheck };
  const items = compact ? homepageServices : services;
  return <div className={`service-grid${compact ? " service-grid-compact" : ""}`}>{items.map((service, index) => { const Icon = icons[service.id]; return <Link key={service.id} href={`/kontakt?sluzba=${service.id}`} className={`service-card${service.featured ? " featured" : ""}`} aria-label={`Poptat službu ${service.name}`}>
    {service.featured && <span className="card-badge">Celej blejsk</span>}
    <div><span className="service-icon"><Icon /></span><span className="service-number">0{index + 1}</span><h3>{service.name}</h3><p>{service.short}</p></div>
    <ul>{service.items.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul>
    <div className="service-foot"><strong>{service.price}</strong><span className="service-cta">Poptat <ArrowRight size={17} /></span></div>
  </Link>})}</div>;
}
