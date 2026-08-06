"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import Link from "next/link";

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <section className="safe-error"><div className="safe-error-card"><span className="safe-error-icon"><AlertTriangle /></span><span className="eyebrow">Něco se zadrhlo</span><h1>Blejsk teď na chvíli zhasl.</h1><p>Technické podrobnosti jsme bezpečně schovali. Zkuste stránku načíst znovu, nebo se vraťte na úvod.</p><div className="button-row"><button type="button" className="button" onClick={retry}><RotateCcw /> Zkusit znovu</button><Link href="/" className="button button-outline">Zpět na úvod</Link></div></div></section>;
}

