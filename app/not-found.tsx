import { MapPin, SearchX } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return <section className="safe-error"><div className="safe-error-card"><span className="safe-error-icon"><SearchX /></span><span className="eyebrow">Chyba 404</span><h1>Tady žádnej blejsk není.</h1><p>Požadovaná stránka neexistuje nebo se přestěhovala. Webovou strukturu ani technické podrobnosti tu proto hledat nemusíte.</p><div className="button-row"><Link href="/" className="button">Zpět na úvod</Link><Link href="/jak-k-nam" className="button button-outline"><MapPin /> Jak k nám</Link></div></div></section>;
}
