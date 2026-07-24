import type { Metadata } from "next";
import QuoteCta from "@/components/QuoteCta";

export const metadata: Metadata = {
  title: "Projekte & Referenzen",
  description: "Strukturierte Einblicke in Reinigungs- und Hauswartungsprojekte von Amdrix.",
};

const projectTemplates = [
  {
    title: "Bauendreinigung einer Gewerbefläche in Bern",
    region: "Bern",
    propertyType: "Gewerbefläche",
    startingPoint: "Nach Abschluss der Bauarbeiten mussten Baustaub, Verschmutzungen und sichtbare Rückstände vollständig entfernt werden.",
    services: "Grobreinigung, Feinreinigung, Glasreinigung, Bodenreinigung und Reinigung der Sanitärbereiche.",
    challenge: "Objektspezifische Herausforderungen und besondere Anforderungen werden nach Erhalt der Projektdaten ergänzt.",
    implementation: "Der Einsatz wurde mit mehreren Mitarbeitenden und professionellen Reinigungsmaschinen durchgeführt.",
    result: "Die Flächen wurden termingerecht und bezugsfertig übergeben.",
    duration: "Wird mit den verifizierten Projektdaten ergänzt.",
  },
  {
    title: "Umzugs- und Endreinigung einer Wohnung",
    region: "Ort oder Region wird ergänzt",
    propertyType: "Wohnung",
    startingPoint: "Ausgangszustand, Wohnungsgrösse und Anforderungen der Übergabe werden mit den tatsächlichen Projektdaten ergänzt.",
    services: "Vorgesehene Struktur: Küche, Sanitärbereiche, Böden, Oberflächen, Fenster und vereinbarte Zusatzleistungen.",
    challenge: "Besondere Verschmutzungen, empfindliche Materialien oder enge Übergabetermine werden hier dokumentiert.",
    implementation: "Teamgrösse, eingesetzte Mittel, Arbeitsschritte und Qualitätskontrolle werden hier nachvollziehbar beschrieben.",
    result: "Das bestätigte Ergebnis und die Art der Übergabe werden nach Abschluss des Projekts ergänzt.",
    duration: "Wird ergänzt",
  },
  {
    title: "Hauswartung und laufende Objektbetreuung",
    region: "Ort oder Region wird ergänzt",
    propertyType: "Mehrfamilienhaus oder Gewerbeobjekt",
    startingPoint: "Objektgrösse, Nutzungsart, bisherige Betreuung und vereinbarter Leistungsbedarf werden hier festgehalten.",
    services: "Vorgesehene Struktur: Kontrollgänge, Treppenhausreinigung, Umgebungspflege, Winterdienst und Kleinunterhalt nach Einsatzplan.",
    challenge: "Objektspezifische Abläufe, Zugänge, Einsatzzeiten und Koordinationsbedarf werden hier beschrieben.",
    implementation: "Einsatzrhythmus, Ansprechpersonen, Dokumentation und Koordination der Mitarbeitenden werden transparent dargestellt.",
    result: "Die bestätigten Verbesserungen und laufenden Resultate werden nach Freigabe durch die Kundschaft ergänzt.",
    duration: "Laufender Einsatz · genaue Dauer wird ergänzt",
  },
];

export default function ProjektePage() {
  return <main id="main-content">
    <section className="project-hero"><div className="shell project-hero-grid"><div data-reveal><p className="eyebrow light">Projekte im Detail</p><h1>Vom Auftrag zum sichtbaren Resultat.</h1></div><p data-reveal>Diese drei vorbereiteten Projektmodelle werden mit den verifizierten Informationen, Bildern und Freigaben der tatsächlichen Einsätze vervollständigt.</p></div></section>

    <section className="section project-cases-section">
      <div className="shell project-cases">
        {projectTemplates.map((project, index) => <article className="project-case" key={project.title} data-reveal>
          <header className="project-case-header">
            <div><p className="eyebrow">Projektmodell {String(index + 1).padStart(2, "0")}</p><h2>{project.title}</h2></div>
            <span className="project-template-badge">In Vorbereitung</span>
          </header>

          <dl className="project-meta">
            <div><dt>Ort oder Region</dt><dd>{project.region}</dd></div>
            <div><dt>Objektart</dt><dd>{project.propertyType}</dd></div>
            <div><dt>Projektdauer</dt><dd>{project.duration}</dd></div>
          </dl>

          <div className="project-detail-grid">
            <section><h3>Ausgangslage</h3><p>{project.startingPoint}</p></section>
            <section><h3>Ausgeführte Leistungen</h3><p>{project.services}</p></section>
            <section><h3>Herausforderung</h3><p>{project.challenge}</p></section>
            <section><h3>Umsetzung</h3><p>{project.implementation}</p></section>
            <section className="project-result"><h3>Resultat</h3><p>{project.result}</p></section>
          </div>

          <section className="project-media-section" aria-label={`Bilder für ${project.title}`}>
            <div className="project-media-heading"><h3>Bilder</h3><p>Die freigegebenen Projektfotos werden später ergänzt.</p></div>
            <div className="project-image-placeholders" data-media-slot={`project-${index + 1}-images`}><div role="img" aria-label="Platzhalter für Projektbild"><span>Projektbild 01</span><strong>Foto folgt</strong></div><div role="img" aria-label="Platzhalter für Projektbild"><span>Projektbild 02</span><strong>Foto folgt</strong></div></div>
          </section>

          <section className="project-comparison-section">
            <div className="project-media-heading"><h3>Vorher-/Nachher-Vergleich</h3><p>Vergleichsbilder werden aus derselben Perspektive eingesetzt.</p></div>
            <div className="project-comparison-placeholders" data-media-slot={`project-${index + 1}-before-after`}><div><span>Vorher</span><strong>Foto folgt</strong></div><div><span>Nachher</span><strong>Foto folgt</strong></div></div>
          </section>

          <section className="project-review-section"><h3>Kundenbewertung</h3><p>Noch keine verifizierte und zur Veröffentlichung freigegebene Kundenbewertung hinterlegt.</p></section>
        </article>)}
      </div>
    </section>

    <QuoteCta title="Möchten Sie Ihr Projekt persönlich mit uns besprechen?" />
  </main>;
}
