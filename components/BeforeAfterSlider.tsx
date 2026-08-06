"use client";

import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";

export type BeforeAfterSliderProps = { beforeSrc: string; afterSrc: string; beforeAlt: string; afterAlt: string; title?: string; description?: string };

export function BeforeAfterSlider(props: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const setFromPointer = (clientX: number, rect: DOMRect) => setPosition(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
  return <figure className="ba-figure">{props.title && <figcaption><h3>{props.title}</h3>{props.description && <p>{props.description}</p>}</figcaption>}
    <div className="ba-slider" role="slider" tabIndex={0} aria-label="Porovnání fotografie před a po. Tažením zobrazíte rozdíl." aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(position)}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setFromPointer(e.clientX, e.currentTarget.getBoundingClientRect()); }}
      onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) setFromPointer(e.clientX, e.currentTarget.getBoundingClientRect()); }}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 5)); }}>
      <Image src={props.afterSrc} alt={props.afterAlt} fill sizes="(max-width: 900px) 100vw, 900px" className="ba-image" />
      <div className="ba-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><Image src={props.beforeSrc} alt={props.beforeAlt} fill sizes="(max-width: 900px) 100vw, 900px" className="ba-image" /></div>
      <span className="ba-label before">Před</span><span className="ba-label after">Po</span><span className="ba-handle" style={{ left: `${position}%` }}><span><ChevronsLeftRight /></span></span>
    </div>
  </figure>;
}
