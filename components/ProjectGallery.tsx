"use client";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/site-paths";

const projects = [
  { src: assetPath("/assets/storefront.jpg"), alt: "Gereinigte Glasfront einer Gewerbefläche", title: "Gewerbe- & Glasreinigung", category: "Gewerbe", className: "wide" },
  { src: assetPath("/assets/clean-room.jpg"), alt: "Sauberer Innenraum nach der Endreinigung", title: "Wohnungs-Endreinigung", category: "Privat", className: "tall" },
  { src: assetPath("/assets/bathroom.jpg"), alt: "Gereinigtes Badezimmer", title: "Detailreinigung Badezimmer", category: "Endreinigung", className: "" },
  { src: assetPath("/assets/clean-room-2.jpg"), alt: "Gepflegter Wohnraum mit Holzboden", title: "Bezugsfertiger Wohnraum", category: "Umzug", className: "" },
  { src: assetPath("/assets/bathroom-detail.jpg"), alt: "Sorgfältig gereinigter Badezimmerbereich", title: "Sauber bis ins Detail", category: "Spezialreinigung", className: "tall" },
  { src: assetPath("/assets/team.jpg"), alt: "Amdrix Team bei einem Einsatz", title: "Hauswartung vor Ort", category: "Hauswartung", className: "wide" },
];
export default function ProjectGallery() {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  useEffect(() => { const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); }; window.addEventListener("keydown", onKeyDown); return () => window.removeEventListener("keydown", onKeyDown); }, []);
  useEffect(() => { document.body.classList.toggle("modal-open", Boolean(selected)); return () => document.body.classList.remove("modal-open"); }, [selected]);
  return <><div className="project-grid">{projects.map((project) => <button type="button" className={`project-card ${project.className}`} key={project.src} onClick={() => setSelected(project)} aria-label={`${project.title} vergrössern`}><img src={project.src} alt={project.alt} /><span className="project-overlay"><span>{project.category}</span><strong>{project.title}</strong></span></button>)}</div>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}><button className="lightbox-close" type="button" onClick={() => setSelected(null)} aria-label="Ansicht schliessen">×</button><div className="lightbox-content"><img src={selected.src} alt={selected.alt} /><div><span>{selected.category}</span><strong>{selected.title}</strong></div></div></div>}</>;
}
