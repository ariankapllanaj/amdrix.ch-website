import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { assetPath } from "@/lib/site-paths";
import QuoteCta from "@/components/QuoteCta";
import { company } from "@/lib/company";

export const metadata: Metadata = { title: "Professionelle Hauswartung", description: `Hauswartung, Kontrollgänge, Innen- und Aussenpflege, Winterdienst und Kleinunterhalt. ${company.serviceRegion}` };
const services = [
  ["01", "Kontrollgänge & Präsenzdienst", "Regelmässige Rundgänge, Zustandskontrollen und Sichtprüfungen von Allgemeinflächen und Aussenbereichen."],
  ["02", "Innenpflege", "Pflege von Treppenhäusern, Eingangsbereichen, Liftkabinen, Waschküchen und Gemeinschaftsräumen."],
  ["03", "Aussenpflege", "Pflege von Vorplätzen, Zugängen und Aussenanlagen sowie Entfernung von grobem Schmutz."],
  ["04", "Tiefgarage & Parkflächen", "Reinigung und Kontrolle von Fahrflächen, Ecken und Rampenbereichen nach Plan und Objektbedarf."],
  ["05", "Grün- & Umgebungspflege", "Rasen mähen, Rabatten pflegen, Laub aufnehmen und saisonale Umgebungspflege nach Vereinbarung."],
  ["06", "Kleinunterhalt & Mängelmeldungen", "Einfache Unterhaltsarbeiten sowie Entgegennahme, Priorisierung und Weiterleitung von Meldungen."],
  ["07", "Winterdienst", "Schneeräumung und Glättebekämpfung von Zugängen, Wegen und Vorplätzen nach Vereinbarung."],
  ["08", "Koordination externer Partner", "Organisation und Abstimmung von Handwerkern oder Fachbetrieben bei Bedarf."],
];
export default function HauswartungPage() {
  return <main id="main-content">
    <PageHero eyebrow="Liegenschaftsservice" title="Hauswartung, auf die Sie sich verlassen können." text="Wir sorgen für Ordnung, Werterhalt und einen reibungslosen Betrieb Ihrer Liegenschaft – sorgfältig geplant und flexibel auf Ihren Bedarf abgestimmt." image="/assets/team.jpg" imageAlt="Amdrix Team bei der Hauswartung" />
    <section className="section subpage-intro"><div className="shell intro-grid"><div data-reveal><p className="eyebrow">Ganzheitlich betreut</p><h2>Wir behalten Ihre Liegenschaft im Blick.</h2></div><div className="intro-copy" data-reveal><p>Von der regelmässigen Kontrolle bis zum saisonalen Unterhalt: Unsere Hauswartung wird individuell nach Objekt, Nutzung und gewünschter Einsatzzeit organisiert.</p></div></div></section>
    <section className="section service-list-section"><div className="shell service-list-grid">{services.map(([number, title, text]) => <article className="service-list-card" key={number} data-reveal><div className="service-card-top"><span>{number}</span><span aria-hidden="true">↗</span></div><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="section image-statement"><div className="shell image-statement-grid"><div className="statement-image" data-reveal><img src={assetPath("/assets/team.jpg")} alt="Amdrix Mitarbeiter an einer Liegenschaft" /></div><div className="statement-copy" data-reveal><p className="eyebrow light">Ein Ansprechpartner</p><h2>Koordiniert, dokumentiert und persönlich begleitet.</h2><p>Wir stimmen Einsatzpläne, Prioritäten und besondere Anforderungen direkt mit Ihnen ab. So bleibt die Betreuung übersichtlich und die Verantwortung klar.</p><ul className="check-list light-list"><li>Individuelle Einsatz- und Kontrollpläne</li><li>Direkte, unkomplizierte Kommunikation</li><li>Flexible Zusatzleistungen nach Bedarf</li></ul></div></div></section>
    <QuoteCta title="Suchen Sie eine verlässliche Betreuung für Ihre Liegenschaft?" />
  </main>;
}
