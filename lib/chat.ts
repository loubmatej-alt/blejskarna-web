import { chatFallback, chatKnowledge } from "@/content/chat-knowledge";

const STOP_WORDS = new Set(["a", "ale", "asi", "by", "co", "do", "i", "jak", "je", "jsem", "k", "ma", "mate", "mi", "muzu", "na", "nebo", "od", "po", "pro", "se", "si", "s", "to", "u", "v", "ve", "z", "za"]);

const normalize = (value: string) => value.toLocaleLowerCase("cs-CZ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const tokens = (value: string) => normalize(value).split(" ").filter((token) => token.length > 1 && !STOP_WORDS.has(token));
const includesAny = (query: string, phrases: string[]) => phrases.some((phrase) => query.includes(phrase));

export function answerFromKnowledge(message: string) {
  const query = normalize(message);
  const queryTokens = new Set(tokens(message));

  if (includesAny(query, ["kolik je hodin", "jaky je cas", "aktualni cas", "kolik je ted hodin", "cas ted"])) {
    const time = new Intl.DateTimeFormat("cs-CZ", { timeZone: "Europe/Prague", hour: "2-digit", minute: "2-digit" }).format(new Date());
    return { answer: `Ve štatlu je právě ${time}. A kdybyste myslel otevíračku: v pracovní dny jedeme od 7:00 do 17:00, v sobotu dle domluvy.`, suggestions: ["Máte dnes otevřeno?", "Jak to probíhá?", "Kde vás najdu?"], links: [], source: "Aktuální čas v Brně" };
  }

  if (includesAny(query, ["jak se mas", "jak se vede", "jak zijes", "co delas", "co je noveho"])) {
    return { answer: "Mám se jak čerstvě nablejskaná kára — parádně! Díky za optání. A co pro vás můžu zjistit?", suggestions: ["Jaké nabízíte služby?", "Pracujete ručně?", "Kde vás najdu?"], links: [], source: "Blejsk poradce" };
  }

  if (includesAny(query, ["dekuji", "diky", "dik moc", "parada", "super diky"])) {
    return { answer: "Není zač! Kdyby vás ještě něco pálilo, sem s tím.", suggestions: ["Jaké nabízíte služby?", "Jak to probíhá?", "Jak vás kontaktovat?"], links: [], source: "Blejsk poradce" };
  }

  let best: { score: number; entry: (typeof chatKnowledge)[number] } | undefined;

  for (const entry of chatKnowledge) {
    let score = 0;
    for (const keyword of entry.keywords) {
      const normalizedKeyword = normalize(keyword);
      const keywordTokens = tokens(keyword);
      if (normalizedKeyword.includes(" ") && query.includes(normalizedKeyword)) score += 8;
      for (const keywordToken of keywordTokens) {
        if (queryTokens.has(keywordToken)) score += 6;
        else if (keywordToken.length >= 5 && [...queryTokens].some((queryToken) => queryToken.length >= 4 && (queryToken.startsWith(keywordToken) || keywordToken.startsWith(queryToken)))) score += 4;
      }
    }
    for (const token of tokens(entry.title)) if (queryTokens.has(token)) score += 1;
    if (!best || score > best.score) best = { score, entry };
  }

  if (!best || best.score < 3) return { ...chatFallback, source: "Kontaktní informace" };
  return { answer: best.entry.answer, suggestions: best.entry.suggestions, links: best.entry.links || [], source: best.entry.title };
}
