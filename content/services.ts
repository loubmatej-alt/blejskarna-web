// Hlavní služby a jejich obsah vycházejí z ceníku platného od 1. 7. 2026.
export const services = [
  {
    id: "interier",
    name: "Interiér",
    price: "1 400 Kč",
    priceValue: 1400,
    short: "Ruční péče o kabinu i kufr pro čistší a příjemnější jízdu.",
    items: ["Kompletní vysátí interiéru včetně kufru", "Čištění plastů mokrou cestou", "Leštění oken zevnitř", "Impregnace nástupních hran", "Provonění interiéru"],
    featured: false,
  },
  {
    id: "komplet",
    name: "Komplet",
    price: "2 400 Kč",
    priceValue: 2400,
    short: "Spojení balíčku Interiér a Exteriér s několika kroky navíc.",
    items: ["Veškeré úkony balíčků Interiér a Exteriér", "Nástřikový vosk", "Tepování koberečků", "Oboustranné leštění skel"],
    featured: true,
  },
  {
    id: "exterier",
    name: "Exteriér",
    price: "1 200 Kč",
    priceValue: 1200,
    short: "Šetrné ruční mytí karoserie, kol, rámů dveří a pneumatik.",
    items: ["Předmytí vozu předčističem", "Odstranění hmyzu", "Mytí vozu šamponem", "Čištění disků kol", "Vysušení vozu", "Setření rámu dveří", "Impregnace pneumatik"],
    featured: false,
  },
] as const;

// Čtvrtá dlaždice na úvodu shrnuje dvě skutečné položky doplňkového ceníku.
export const homepageServices = [
  ...services,
  {
    id: "detailing",
    name: "Detailing & ochrana",
    price: "dle rozsahu",
    short: "Detailing a keramická ochrana laku podle domluveného rozsahu.",
    items: ["Dekontaminace laku", "Rozleštění světlometů", "Vosky s ochranou na 6 nebo 12 měsíců", "Keramická ochrana laku", "Detailing dle rozsahu"],
    featured: false,
  },
] as const;

// Volby v poptávkovém formuláři zahrnují také služby naceněné podle rozsahu.
export const inquiryServices = [
  ...homepageServices,
  {
    id: "individualni",
    name: "Individuální požadavky (vosk, keramika, …)",
    price: "dle domluvy",
  },
] as const;

// Časová okna formuláře upravujte zde, ne uvnitř komponenty.
export const handoverWindows = [
  "7:00–8:00",
  "8:00–9:00",
  "9:00–10:00",
  "10:00–11:00",
  "11:00–12:00",
  "12:00–13:00",
  "13:00–14:00",
  "14:00–15:00",
  "15:00–16:00",
  "16:00–17:00",
  "dle individuální domluvy",
] as const;
export const pickupTimes = ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "dle individuální domluvy"] as const;
