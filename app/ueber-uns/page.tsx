import type { Metadata } from "next";
import QuoteCta from "@/components/QuoteCta";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Über uns",
  description: `Lernen Sie ${company.name}, die Geschäftsleitung und das Team persönlich kennen.`,
};

export default function UeberUnsPage() {
  return <main id="main-content">
    <section className="personal-about-hero">
      <div className="shell personal-about-heading" data-reveal>
        <p className="eyebrow light">Über Amdrix</p>
        <h1>Persönlich geführt. Direkt erreichbar. Verantwortlich umgesetzt.</h1>
        <p>Amdrix wird von Drilon Limani und Amir Ameti persönlich geführt. Drilon Limani ist Inhaber des im Handelsregister eingetragenen Einzelunternehmens Amdrix Hauswartung & Reinigung Limani. Amir Ameti ist für die operative Leitung und Kundenbetreuung verantwortlich. Gemeinsam koordinieren sie Einsätze, begleiten Projekte und bleiben direkte Ansprechpartner für die Kundschaft.</p>
      </div>
      <div className="shell team-photo-placeholder" data-media-slot="team-group" role="img" aria-label="Platzhalter für das zukünftige professionelle Gruppenfoto des Amdrix Teams" data-reveal>
        <span>Professionelles Teamfoto</span>
        <strong>Foto folgt</strong>
      </div>
    </section>

    <section className="section leadership-section" aria-labelledby="leadership-title">
      <div className="shell leadership-heading" data-reveal><p className="eyebrow">Persönlich verantwortlich</p><h2 id="leadership-title">Ihre direkten Ansprechpartner</h2></div>
      <div className="shell leadership-photo-placeholder" data-media-slot="drilon-and-amir" role="img" aria-label="Platzhalter für das zukünftige gemeinsame Foto von Drilon Limani und Amir Ameti" data-reveal><span>Drilon Limani & Amir Ameti</span><strong>Gemeinsames Foto folgt</strong></div>
      <div className="shell leadership-grid">
        <article className="leader-card" data-reveal>
          <div className="portrait-placeholder" data-media-slot="drilon-portrait" role="img" aria-label="Platzhalter für das zukünftige Porträt von Drilon Limani"><span>Porträt</span><strong>Foto folgt</strong></div>
          <div className="leader-copy"><p className="eyebrow">Inhaber</p><h3>Drilon Limani</h3><p className="leader-role">Inhaber und Geschäftsleitung</p><p>Weitere Angaben zu seinen konkreten Verantwortungsbereichen werden später ergänzt.</p></div>
        </article>
        <article className="leader-card" data-reveal>
          <div className="portrait-placeholder portrait-placeholder-alt" data-media-slot="amir-portrait" role="img" aria-label="Platzhalter für das zukünftige Porträt von Amir Ameti"><span>Porträt</span><strong>Foto folgt</strong></div>
          <div className="leader-copy"><p className="eyebrow">Operative Leitung</p><h3>Amir Ameti</h3><p className="leader-role">Operative Leitung und Kundenbetreuung</p><p>Verantwortlich für Kundenanfragen, Besichtigungen, Offerten, Projektbegleitung und die Koordination der Einsätze.</p></div>
        </article>
      </div>
    </section>

    <section className="section team-section">
      <div className="shell team-section-inner" data-reveal>
        <p className="eyebrow light">Gemeinsam im Einsatz</p>
        <h2>Unser Team</h2>
        <p>Unsere Mitarbeitenden übernehmen Reinigungs-, Hauswartungs- und Unterhaltsarbeiten nach klar vereinbarten Leistungs- und Einsatzplänen. Persönliche Verantwortung, sorgfältige Ausführung und direkte Kommunikation stehen dabei im Mittelpunkt.</p>
      </div>
    </section>

    <QuoteCta title="Lernen wir Ihr Objekt und Ihre Anforderungen kennen." />
  </main>;
}
