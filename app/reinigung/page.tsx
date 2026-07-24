import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { assetPath } from "@/lib/site-paths";
import QuoteCta from "@/components/QuoteCta";

export const metadata: Metadata = { title: "Professionelle Reinigung", description: "Unterhaltsreinigung, Umzugsreinigung, Endreinigung, Fensterreinigung und Spezialreinigung für Privat- und Geschäftskunden." };
const services = [
  ["01", "Unterhaltsreinigung", "Regelmässige Reinigung von Büros, Praxen, Verwaltungsräumen, Gewerbeflächen und Allgemeinbereichen."],
  ["02", "Treppenhaus- & Liegenschaftsreinigung", "Pflege von Eingängen, Liftbereichen, Gemeinschaftsflächen, Keller- und Technikbereichen nach Turnus."],
  ["03", "Wohnungs- & Endreinigung", "Gründliche Reinigung von Küche, Bad, Böden, Türen, Fenstern und allen relevanten Oberflächen."],
  ["04", "Umzugsreinigung", "Komplette Reinigung mit Abnahme- und Nachbesserungsservice nach individueller Vereinbarung."],
  ["05", "Bau- & Umbaureinigung", "Entfernung von Bauschmutz und Feinreinigung nach Handwerkerarbeiten bis zur Bezugsbereitschaft."],
  ["06", "Fenster- & Glasreinigung", "Reinigung von Fenstern, Glasflächen, Rahmen und Zugängen – innen und aussen je nach Objekt."],
  ["07", "Teppich- & Polsterreinigung", "Schonende, materialgerechte Reinigung passend zu Oberfläche und Verschmutzungsgrad."],
  ["08", "Grund- & Spezialreinigung", "Intensivreinigung einzelner Bereiche, saisonale Einsätze und Zusatzleistungen nach Bedarf."],
];
export default function ReinigungPage() {
  return <main id="main-content">
    <PageHero eyebrow="Professionelle Reinigung" title="Sauberkeit, die einen Unterschied macht." text="Gründliche Reinigung für Privatkundschaft, Unternehmen und Liegenschaften – zuverlässig ausgeführt und passend zu Ihrem Tagesablauf geplant." image="/assets/storefront.jpg" imageAlt="Professionell gereinigte Gewerbefläche" />
    <section className="section subpage-intro"><div className="shell intro-grid"><div data-reveal><p className="eyebrow">Sauberkeit mit System</p><h2>Jedes Objekt stellt andere Anforderungen.</h2></div><div className="intro-copy" data-reveal><p>Deshalb definieren wir Leistung, Frequenz und Einsatzzeit gemeinsam mit Ihnen. Das Ergebnis: eine Lösung, die im Alltag funktioniert und konstant überzeugt.</p></div></div></section>
    <section className="section service-list-section"><div className="shell service-list-grid">{services.map(([number, title, text]) => <article className="service-list-card" key={number} data-reveal><div className="service-card-top"><span>{number}</span><span aria-hidden="true">↗</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="section image-statement clean-statement"><div className="shell image-statement-grid"><div className="statement-image" data-reveal><img src={assetPath("/assets/clean-room.jpg")} alt="Gereinigter Innenraum" /></div><div className="statement-copy" data-reveal><p className="eyebrow light">Unser Qualitätsanspruch</p><h2>Gründlich bis ins Detail. Verlässlich im Ablauf.</h2><p>Saubere Resultate entstehen durch gute Planung, sorgfältige Ausführung und eine klare Kontrolle der vereinbarten Leistungen.</p><ul className="check-list light-list"><li>Abgestimmt auf Material, Nutzung und Objekt</li><li>Flexible Einzel- oder regelmässige Einsätze</li><li>Transparente Leistungen ohne Überraschungen</li></ul></div></div></section>
    <QuoteCta title="Benötigen Sie eine Reinigung, die zuverlässig erledigt wird?" />
  </main>;
}
