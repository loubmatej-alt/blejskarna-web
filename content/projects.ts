// Fotografie jsou skutečné realizace převzaté z veřejné galerie. Původní web neuvádí modely ani provedené služby.
const realizationProjects = [1, 6, 3, 8, 11, 4, 9, 12].map((n, index) => ({
  src: `/photos/realizace-${n}.jpg`,
  alt: `Ukázka realizace Blejskárny Štatl ${index + 1}`,
  caption: "Ukázka z realizací Blejskárny",
  // TODO: doplnit typ vozu, provedenou službu, výchozí stav a výsledek.
}));

export const projects = [
  ...realizationProjects,
  {
    src: "/photos/prostory-blejskarna.jpg",
    alt: "Čistý mycí box Blejskárny Štatl s výrazným stropním osvětlením",
    caption: "Prostory Blejskárny Štatl",
  },
];

export const beforeAfterProjects: Array<{ beforeSrc: string; afterSrc: string; beforeAlt: string; afterAlt: string; title?: string; description?: string }> = [
  {
    beforeSrc: "/photos/pred-po/img17-pred.jpg",
    afterSrc: "/photos/pred-po/img17-po-enhanced.jpg",
    beforeAlt: "Modrá Škoda před ruční péčí v Blejskárně",
    afterAlt: "Modrá Škoda po ruční péči v Blejskárně",
    title: "Čistý lak, výraznější barva",
  },
  {
    beforeSrc: "/photos/pred-po/img18-pred.jpg",
    afterSrc: "/photos/pred-po/img18-po-enhanced.jpg",
    beforeAlt: "Zadní část modré Škody před ruční péčí",
    afterAlt: "Zadní část modré Škody po ruční péči",
    title: "Lesk ze všech úhlů",
  },
  {
    beforeSrc: "/photos/pred-po/img19-pred.jpg",
    afterSrc: "/photos/pred-po/img19-po-enhanced.jpg",
    beforeAlt: "Přední část modré Škody před ruční péčí",
    afterAlt: "Přední část modré Škody po ruční péči",
    title: "Rozdíl, který je vidět",
  },
  {
    beforeSrc: "/photos/pred-po/img20-pred.jpg",
    afterSrc: "/photos/pred-po/img20-po-enhanced.jpg",
    beforeAlt: "Modrá Škoda před dokončením péče",
    afterAlt: "Modrá Škoda po dokončení péče",
    title: "Finální blejsk",
  },
];
