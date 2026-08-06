import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { faq } from "@/content/faq";
import { SectionTitle } from "@/components/SectionTitle";

export function FaqSection() {
  return <section className="section faq-section" aria-label="Často kladené otázky"><div className="container"><div className="faq-heading"><SectionTitle eyebrow="Často se ptáte" title="Co vědět před první návštěvou" text="Rychlé odpovědi k ruční péči, cenám, termínu i příjezdu do garáží IBC." /><Link href="/kontakt" className="button button-outline">Ještě něco? Napište nám <ArrowRight /></Link></div><div className="faq-grid">{faq.map((item) => <details key={item.q}><summary>{item.q}<span aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div></div></section>;
}
