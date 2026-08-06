import Image from "next/image";
import { projects } from "@/content/projects";

export function PhotoGrid({ limit }: { limit?: number }) { const items = limit ? projects.slice(0, limit) : projects; return <div className="photo-grid">{items.map((project, i) => { const isSpace = project.src === "/photos/prostory-blejskarna.jpg"; return <figure key={project.src} className={isSpace ? "photo-space" : `photo-${(i % 4) + 1}`}><Image src={project.src} alt={project.alt} fill sizes={isSpace ? "(max-width: 1180px) 100vw, 1180px" : "(max-width: 700px) 100vw, 50vw"} /><figcaption>{project.caption}</figcaption></figure>; })}</div>; }
