import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
export const metadata: Metadata = { title: "Děkujeme za poptávku", robots: { index: false, follow: false } };
export default function ThanksPage() { return <section className="thanks"><div><CheckCircle2 /><span className="eyebrow">Máme to</span><h1>Děkujeme, požadavek jsme přijali.</h1><p>Jakmile prověříme kapacitu, ozveme se vám s potvrzením nebo návrhem jiného termínu. Termín zatím není závazně rezervovaný.</p><Link href="/" className="button">Zpět na úvod</Link></div></section>; }
