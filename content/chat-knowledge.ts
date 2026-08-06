import { contact } from "@/content/contact";
import { openingHours } from "@/content/opening-hours";
import { addOns, surcharges } from "@/content/pricing";
import { googleReviews } from "@/content/reviews";
import { services } from "@/content/services";

export type ChatLink = { label: string; href: string; external?: boolean };

export type ChatKnowledgeEntry = {
  id: string;
  title: string;
  answer: string;
  keywords: string[];
  suggestions: string[];
  links?: ChatLink[];
};

const serviceById = Object.fromEntries(services.map((service) => [service.id, service]));
const serviceAnswer = (id: keyof typeof serviceById) => {
  const service = serviceById[id];
  return `Jasný — balíček ${service.name} vyjde na ${service.price}. V rámci šichty uděláme: ${service.items.join(", ")}. Konkrétní cenu může ovlivnit velikost a skutečný stav káry.`;
};

const addOnAnswer = addOns.map(([name, price]) => `${name}: ${price}`).join("; ");

export const chatKnowledge: ChatKnowledgeEntry[] = [
  {
    id: "greeting",
    title: "Uvítání",
    answer: "Zdar jak sviňa! Tady Blejsk poradce. Poradím s cenami, službami, cestou do garáží i poptávkou. Co potřebujete vědět?",
    keywords: ["ahoj", "cau", "cus", "zdar", "zdravim", "dobry den", "nazdar"],
    suggestions: ["Jaké nabízíte služby?", "Pracujete ručně?", "Jak to probíhá?"],
  },
  {
    id: "about",
    title: "O Blejskárně",
    answer: "Blejskárna Štatl je ruční automyčka a detailingové studio v centru Brna. Najdete nás v podzemních garážích IBC na Příkopě. Interiér, exteriér i komplet děláme poctivě ručně — žádnej šolich.",
    keywords: ["kdo jste", "co jste", "co je blejskarna", "blejskarna", "o vas", "automycka", "mycka", "studio", "statl"],
    suggestions: ["Pracujete ručně?", "Jaké nabízíte služby?", "Kde vás najdu?"],
    links: [{ label: "Více o Blejskárně", href: "/o-nas" }],
  },
  {
    id: "handwash",
    title: "Poctivá ruční péče",
    answer: "Jo, všechno děláme ručně. Žádný automatický tunel ani kartáče — o káru se postaráme poctivě krok za krokem, žádnej šolich.",
    keywords: ["rucne", "rucni", "pracujete rucne", "myjete rucne", "rucni prace", "automat", "automaticka mycka", "tunel", "kartace", "poctive", "solich"],
    suggestions: ["Jak to probíhá?", "Jaké nabízíte služby?", "Ukázat realizace"],
    links: [{ label: "Prohlédnout služby", href: "/sluzby" }, { label: "Před a po / Galerie", href: "/realizace" }],
  },
  {
    id: "services",
    title: "Služby a základní ceny",
    answer: `Na výběr jsou tři hlavní balíčky: ${services.map((service) => `${service.name} za ${service.price}`).join(", ")}. K tomu zvládneme detailing, keramickou ochranu a další doplňky. Prostě péče podle toho, co vaše kára potřebuje.`,
    keywords: ["sluzby", "sluzba", "nabidka", "balicky", "balicek", "cena", "ceny", "cenik", "stoji", "zaplatim", "myti", "umyti", "cisteni"],
    suggestions: ["Co obsahuje Komplet?", "Kolik stojí interiér?", "Jaké máte doplňkové služby?"],
    links: [{ label: "Zobrazit celý ceník", href: "/cenik" }, { label: "Poptat termín", href: "/kontakt" }],
  },
  {
    id: "interior",
    title: "Balíček Interiér",
    answer: serviceAnswer("interier"),
    keywords: ["interier", "vnitrni", "kabina", "kufr", "vysati", "plasty", "okna zevnitr", "provoneni"],
    suggestions: ["Nabízíte tepování?", "Co obsahuje Komplet?", "Jak funguje poptávka?"],
    links: [{ label: "Poptat Interiér", href: "/kontakt?sluzba=interier" }],
  },
  {
    id: "exterior",
    title: "Balíček Exteriér",
    answer: serviceAnswer("exterier"),
    keywords: ["exterier", "venek", "karoserie", "kola", "disky", "pneumatiky", "hmyz", "sampon", "rucni myti"],
    suggestions: ["Co obsahuje Komplet?", "Nabízíte ochranu laku?", "Kde vás najdu?"],
    links: [{ label: "Poptat Exteriér", href: "/kontakt?sluzba=exterier" }],
  },
  {
    id: "complete",
    title: "Balíček Komplet",
    answer: serviceAnswer("komplet"),
    keywords: ["komplet", "kompletni", "cele auto", "interier i exterier", "dohromady", "nejlepsi balicek"],
    suggestions: ["Kolik stojí interiér?", "Jaké jsou příplatky?", "Chci poptat termín"],
    links: [{ label: "Poptat Komplet", href: "/kontakt?sluzba=komplet" }],
  },
  {
    id: "detailing",
    title: "Detailing a ochrana laku",
    answer: "Detailing se nacenňuje podle domluveného rozsahu. Dekontaminace laku stojí 800 Kč, nástřikový vosk 800 Kč, vosk s ochranou na 6 měsíců 1 500 Kč, na 12 měsíců 2 500 Kč a keramická ochrana laku 20 000 Kč.",
    keywords: ["detailing", "keramika", "keramicka ochrana", "ochrana laku", "lak", "vosk", "dekontaminace", "lesteni", "rozlesteni"],
    suggestions: ["Jaké máte doplňkové služby?", "Jaké jsou příplatky?", "Chci poslat fotografie auta"],
    links: [{ label: "Poptat detailing", href: "/kontakt?sluzba=detailing" }, { label: "Prohlédnout realizace", href: "/realizace" }],
  },
  {
    id: "addons",
    title: "Doplňkové služby",
    answer: `Aktuální doplňky podle ceníku: ${addOnAnswer}. Pokud o některý doplněk stojíte, napište jej do poznámky v poptávce.`,
    keywords: ["doplnky", "doplnkove", "tepovani", "klimatizace", "svetlomety", "motor", "adblue", "ostrikovace", "impregnace", "rezerva"],
    suggestions: ["Jaké jsou příplatky?", "Co obsahuje Komplet?", "Chci poptat termín"],
    links: [{ label: "Celý ceník", href: "/cenik" }, { label: "Poptat službu", href: "/kontakt" }],
  },
  {
    id: "surcharges",
    title: "Příplatky",
    answer: `Příplatky se řídí skutečným stavem a typem vozu. ${surcharges.join(" ")}`,
    keywords: ["priplatek", "priplatky", "suv", "mpv", "van", "offroad", "pickup", "velke auto", "spinave", "znecisteni", "srst", "chlupy", "plisen", "mastnota", "pisek"],
    suggestions: ["Mohu poslat fotografie?", "Kolik stojí Komplet?", "Jak funguje poptávka?"],
    links: [{ label: "Poptávka s fotografiemi", href: "/kontakt" }],
  },
  {
    id: "hours",
    title: "Otevírací doba",
    answer: `Otevírací doba: ${openingHours.map((item) => `${item.days} ${item.hours}`).join(", ")}. Konkrétní termín je potřeba předem potvrdit.`,
    keywords: ["oteviraci", "otevreno", "otviracka", "kdy", "hodiny", "pracovni doba", "sobota", "nedele", "vikend", "dnes", "zittra"],
    suggestions: ["Jak funguje rezervace?", "Kde vás najdu?", "Chci poptat termín"],
    links: [{ label: "Navrhnout termín", href: "/kontakt" }],
  },
  {
    id: "directions",
    title: "Adresa, příjezd a parkování",
    answer: `Najdete nás v podzemních garážích IBC na adrese ${contact.address}. U vjezdové závory si vezměte parkovací lístek a uvnitř sledujte značení Blejskárny. Při odjezdu z Blejskárny parkovné neplatíte – výjezd máte zdarma.`,
    keywords: ["kde", "adresa", "prijezd", "cesta", "trasa", "mapa", "ibc", "prikop", "garaze", "garaz", "parkovani", "listek", "zavora", "vyjezd", "zdarma"],
    suggestions: ["Jaká je otevírací doba?", "Jak funguje předání auta?", "Chci spustit navigaci"],
    links: [{ label: "Spustit trasu", href: contact.directionsUrl, external: true }, { label: "Podrobná cesta", href: "/jak-k-nam" }],
  },
  {
    id: "booking",
    title: "Poptávka a potvrzení termínu",
    answer: "Je to na pohodu: 1. Vyberete službu. 2. Ve formuláři navrhnete předání a vyzvednutí káry a klidně přihodíte až 3 fotky. 3. My prověříme kapacitu a ozveme se telefonicky nebo e-mailem. Až po potvrzení termín platí — formulář sám o sobě ještě není rezervace.",
    keywords: ["rezervace", "rezervovat", "objednat", "objednavka", "poptavka", "termin", "volny termin", "predani", "vyzvednuti", "formular", "potvrzeni", "jak to probiha", "probiha", "prubeh", "postup", "proces", "jak to funguje", "funguje", "co me ceka", "navsteva", "co potom"],
    suggestions: ["Mohu poslat fotografie?", "Jak vás kontaktovat?", "Jaká je otevírací doba?"],
    links: [{ label: "Otevřít poptávku", href: "/kontakt" }],
  },
  {
    id: "photos",
    title: "Fotografie v poptávce",
    answer: "K poptávce můžete přiložit nejvýše 3 fotografie ve formátu JPG, PNG nebo WEBP. Každá může mít maximálně 5 MB. Fotky pomohou odhadnout stav vozu a rozsah práce, ale nejsou povinné.",
    keywords: ["fotka", "fotky", "fotografie", "obrazek", "obrazky", "priloha", "prilohy", "nahrat", "upload", "jpg", "png", "webp", "5 mb"],
    suggestions: ["Jak funguje poptávka?", "Jaké jsou příplatky?", "Chci poslat fotografie"],
    links: [{ label: "Poptávka s fotografiemi", href: "/kontakt" }],
  },
  {
    id: "contact",
    title: "Kontakt",
    answer: `Jasný — brnknout můžete na ${contact.phone}, napsat přes WhatsApp nebo e-mailem na ${contact.email}. Pro konkrétní službu a termín je nejlepší poslat poptávku.`,
    keywords: ["kontakt", "telefon", "mobil", "volat", "zavolat", "whatsapp", "email", "e-mail", "napsat", "spojeni"],
    suggestions: ["Chci poptat termín", "Kde vás najdu?", "Jaká je otevírací doba?"],
    links: [{ label: "WhatsApp", href: contact.whatsapp, external: true }, { label: "Zavolat", href: contact.phoneHref }, { label: "Poptat termín", href: "/kontakt" }],
  },
  {
    id: "socials",
    title: "Facebook a Instagram",
    answer: "Máme oboje. Na Facebooku i Instagramu najdete další fotky, novinky a blejsk z našich realizací.",
    keywords: ["facebook", "fb", "instagram", "ig", "insta", "socialni site", "socialni", "site", "socky", "profil", "sleduji", "sledovat"],
    suggestions: ["Ukázat realizace", "Máte Google recenze?", "Jaké nabízíte služby?"],
    links: [{ label: "Facebook", href: contact.facebook, external: true }, { label: "Instagram", href: contact.instagram, external: true }],
  },
  {
    id: "reviews",
    title: "Google recenze",
    answer: `Blejskárna má podle aktuálních údajů na webu hodnocení ${googleReviews.rating} z 5 z celkem ${googleReviews.count} Google recenzí.`,
    keywords: ["recenze", "hodnoceni", "google", "hvezdy", "zkusenosti", "reference", "spokojenost"],
    suggestions: ["Ukázat realizace", "Jaké nabízíte služby?", "Kde vás najdu?"],
    links: [{ label: "Otevřít Google recenze", href: googleReviews.url, external: true }, { label: "Před a po / Galerie", href: "/realizace" }],
  },
  {
    id: "duration",
    title: "Délka práce a dostupnost",
    answer: "Přesná délka práce ani aktuální volné termíny nejsou na webu uvedené. Záleží na vybrané službě, velikosti a stavu vozu. Pošlete nezávaznou poptávku; Blejskárna rozsah prověří a ozve se s potvrzením nebo návrhem jiného termínu.",
    keywords: ["jak dlouho", "doba", "trvani", "hotovo", "cekani", "pockat", "volno", "dostupnost", "nejblizsi termin"],
    suggestions: ["Jak funguje poptávka?", "Chci poslat fotografie", "Jak vás kontaktovat?"],
    links: [{ label: "Zjistit termín", href: "/kontakt" }],
  },
];

export const chatFallback = {
  answer: "Tohle zatím v našich informacích nemám a cucat si to z prstu nebudu. Hoďte nám zprávu přes WhatsApp nebo poptávku a obsluha vám dá jistou odpověď.",
  suggestions: ["Jaké nabízíte služby?", "Kde vás najdu?", "Jak vás kontaktovat?"],
  links: [{ label: "Napsat na WhatsApp", href: contact.whatsapp, external: true }, { label: "Poptat termín", href: "/kontakt" }] satisfies ChatLink[],
};
