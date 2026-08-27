import { PhotoGrid } from "@/components/PhotoGrid";
import { beforeAfterProjects } from "@/content/projects";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { StructuredData } from "@/components/StructuredData";
import { createPageMetadata } from "@/lib/metadata";
import { getBreadcrumbStructuredData } from "@/lib/structured-data";
export const metadata = createPageMetadata({ title: "Před a po – realizace a fotogalerie", description: "Skutečné fotografie aut před a po ručním mytí, čištění a detailingu v Blejskárně Štatl v Brně.", path: "/realizace", image: "/photos/pred-po/img18-po-enhanced.jpg" });
export default function ProjectsPage() { return <><StructuredData data={getBreadcrumbStructuredData([{ name: "Úvod", path: "/" }, { name: "Před a po / Galerie", path: "/realizace" }])} /><section className="page-hero"><div className="container"><span className="eyebrow light">Žádná fotobanka</span><h1>Skutečný blejsk</h1><p>Posuňte jezdcem a podívejte se na rozdíl před a po. Níže najdete další skutečné realizace Blejskárny.</p></div></section><section className="section"><div className="container"><div className="ba-list">{beforeAfterProjects.map((project) => <BeforeAfterSlider key={project.beforeSrc} {...project} />)}</div><div className="gallery-heading"><span className="eyebrow">Další práce</span><h2>Galerie realizací</h2></div><PhotoGrid /></div></section></>; }
