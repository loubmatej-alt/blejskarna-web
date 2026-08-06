"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, Phone, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { contact } from "@/content/contact";

const links = [
  ["/", "Úvod"], ["/sluzby", "Služby"], ["/cenik", "Ceník"], ["/realizace", "Před a po / Galerie"], ["/o-nas", "O nás"], ["/jak-k-nam", "Jak k nám"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link href="/" className="logo-link" aria-label="Blejskárna – úvod">
        <Image src="/brand/logo.svg" alt="Blejskárna Štatl" width={190} height={92} priority />
      </Link>
      <nav className="desktop-nav" aria-label="Hlavní navigace">
        {links.map(([href, label]) => <Link key={href} href={href} className={pathname === href ? "active" : ""}>{label}</Link>)}
      </nav>
      <Link className="button button-small nav-cta" href="/kontakt">Poptat termín</Link>
      <button className="menu-button" aria-label={open ? "Zavřít menu" : "Otevřít menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav className="mobile-nav" aria-label="Mobilní navigace">
      {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <Link href="/kontakt" className="button" onClick={() => setOpen(false)}>Poptat termín</Link>
      <a href={contact.phoneHref}><Phone size={18} /> {contact.phone}</a>
    </nav>}
  </header>;
}
