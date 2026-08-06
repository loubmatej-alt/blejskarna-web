"use client";

import { ArrowRight, Bot, LoaderCircle, MessageCircle, Send, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import type { ChatLink } from "@/content/chat-knowledge";

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  source?: string;
  suggestions?: string[];
  links?: ChatLink[];
};

const welcome: ChatMessage = {
  role: "assistant",
  text: "Zdar! Jsem Blejsk poradce. Poradím s cenami, službami, cestou do garáží i poptávkou — žádnej šolich a žádný vymyšlenosti.",
  source: "Blejskárna Štatl",
  suggestions: ["Jaké nabízíte služby?", "Kolik stojí Komplet?", "Kde vás najdu?"],
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcome]);
  const [value, setValue] = useState("");
  const [pending, setPending] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, pending]);

  const ask = async (question: string) => {
    const message = question.trim();
    if (!message || pending) return;
    setMessages((current) => [...current, { role: "user", text: message }]);
    setValue("");
    setPending(true);
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Chat teď není dostupný.");
      setMessages((current) => [...current, { role: "assistant", text: data.answer, source: data.source, suggestions: data.suggestions, links: data.links }]);
    } catch (error) {
      setMessages((current) => [...current, { role: "assistant", text: error instanceof Error ? error.message : "Chat teď není dostupný. Zkuste to prosím později.", suggestions: ["Jak vás kontaktovat?"] }]);
    } finally {
      setPending(false);
    }
  };

  const submit = (event: FormEvent) => { event.preventDefault(); void ask(value); };
  const lastSuggestions = [...messages].reverse().find((message) => message.role === "assistant")?.suggestions || [];

  return <div className={`chat-widget${open ? " is-open" : ""}`}>
    {open && <section className="chat-panel" role="dialog" aria-label="Blejsk poradce" aria-modal="false">
      <header className="chat-header"><span className="chat-avatar"><Bot /></span><div><strong>Blejsk poradce</strong><small><i /> Online · informace z webu</small></div><button type="button" onClick={() => setOpen(false)} aria-label="Zavřít chat"><X /></button></header>
      <div className="chat-log" ref={logRef} aria-live="polite">
        {messages.map((message, index) => <article className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
          <p>{message.text}</p>
          {message.source && <small><Sparkles /> Zdroj: {message.source}</small>}
          {message.links && message.links.length > 0 && <div className="chat-links">{message.links.map((link) => link.external || link.href.startsWith("tel:") ? <a href={link.href} key={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label}<ArrowRight /></a> : <Link href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowRight /></Link>)}</div>}
        </article>)}
        {pending && <div className="chat-typing"><LoaderCircle className="spin" /> Šmejdím v informacích…</div>}
      </div>
      <div className="chat-suggestions">{lastSuggestions.slice(0, 2).map((suggestion) => <button type="button" key={suggestion} onClick={() => void ask(suggestion)} disabled={pending}>{suggestion}</button>)}</div>
      <form className="chat-form" onSubmit={submit}><label htmlFor="chat-question" className="sr-only">Napište otázku</label><input id="chat-question" value={value} onChange={(event) => setValue(event.target.value)} maxLength={500} placeholder="Ptejte se, co vás pálí…" autoComplete="off" /><button type="submit" aria-label="Odeslat otázku" disabled={pending || value.trim().length < 2}><Send /></button></form>
      <p className="chat-disclaimer">Volný termín a konečnou cenu vždy potvrzuje obsluha.</p>
    </section>}
    <button className="chat-launcher" type="button" onClick={() => setOpen((current) => !current)} aria-expanded={open} aria-label={open ? "Zavřít Blejsk poradce" : "Otevřít Blejsk poradce"}>{open ? <X /> : <MessageCircle />}<span>{open ? "Zavřít" : "Potřebujete poradit?"}</span></button>
  </div>;
}
