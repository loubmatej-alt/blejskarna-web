// Ceny jsou přepsané z veřejného ceníku Blejskárny, který je platný od 1. 7. 2026.
export const addOns = [
  ["Nástřikový vosk", "800 Kč"],
  ["Vosk – 6 měsíců", "1 500 Kč"],
  ["Vosk – 12 měsíců", "2 500 Kč"],
  ["Kompletní tepování interiéru", "1 500 Kč"],
  ["Tepování koberečků", "400 Kč"],
  ["Rozleštění světlometů", "od 1 000 Kč"],
  ["Impregnace vnitřních plastů", "300 Kč"],
  ["Hloubkové čištění plastů", "400 Kč"],
  ["Impregnace kůže", "1 200 Kč"],
  ["Impregnace venkovních plastů", "300 Kč"],
  ["Vyčištění klimatizace s dezinfekčním účinkem", "600 Kč"],
  ["Dekontaminace laku", "800 Kč"],
  ["Mytí motoru (na vlastní nebezpečí)", "500 Kč"],
  ["Čištění prostoru rezervy", "300 Kč"],
  ["Doplnění kapaliny do ostřikovačů", "40 Kč/l"],
  ["Doplnění AdBlue", "50 Kč/l"],
  ["Keramická ochrana laku", "20 000 Kč"],
  ["Detailing", "dle rozsahu"],
] as const;

export const surcharges = [
  "Při silném znečištění (mastnota, písek, plíseň, zvířecí srst…) příplatek 30 %.",
  "Vyšší třída, SUV, MPV, crossover, pick-up: příplatek 20 %.",
  "VAN, offroad a podobné vozy: příplatek 30 %.",
] as const;
