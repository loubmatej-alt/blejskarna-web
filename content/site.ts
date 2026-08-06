// Základní texty a SEO nastavení webu upravujte zde.
export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://blejskarna.cz",
  name: "Blejskárna Štatl",
  title: "Blejskárna Štatl | Ruční mytí aut v centru Brna",
  description: "Ruční mytí, čištění interiéru a kompletní péče o auto v podzemních garážích IBC na ulici Příkop v Brně.",
  claim: "Chytni blejsk.",
} as const;
