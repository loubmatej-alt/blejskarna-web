import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { contact } from "@/content/contact";

export function MobileCTA() { return <div className="mobile-cta"><a href={contact.phoneHref}><Phone /> Volat</a><a href={contact.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a><Link href="/kontakt"><CalendarCheck /> Poptat</Link></div>; }
