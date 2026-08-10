import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceCards } from "@/components/ServiceCards";
import { createPageMetadata } from "@/lib/metadata";
export const metadata = createPageMetadata({ title: "Služby ruční automyčky v Brně", description: "Ruční mytí auta, čištění interiéru, kompletní péče, detailing a ochrana laku v Blejskárně Štatl v centru Brna.", path: "/sluzby", image: "/photos/hero-mustang-handwash.png" });
export default function ServicesPage() { return <><section className="page-hero"><div className="container"><span className="eyebrow light">Co vám nablejskáme</span><h1>Služby</h1><p>Jasně rozepsaná ruční péče o interiér i exteriér. Bez odborných kudrlinek.</p></div></section><section className="section"><div className="container"><ServiceCards /><div className="content-cta"><h2>Potřebujete něco navíc?</h2><p>V ceníku najdete tepování, vosky, impregnace, keramickou ochranu i další doložené doplňky.</p><Link href="/cenik" className="button">Projít celý ceník <ArrowRight /></Link></div></div></section></>; }
