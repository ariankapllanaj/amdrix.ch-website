import Link from "next/link";
import { assetPath } from "@/lib/site-paths";
import { company } from "@/lib/company";

const valuePoints = [
  { number: "01", title: "Verlässlich geplant", text: "Klare Absprachen, termingerechte Einsätze und eine direkte Ansprechperson." },
  { number: "02", title: "Sorgfältig ausgeführt", text: "Professionelle Arbeit mit Blick fürs Detail – diskret, gründlich und konstant." },
  { number: "03", title: "Individuell betreut", text: "Leistungen, Frequenzen und Einsatzzeiten passend zu Ihrem Objekt und Alltag." },
];
const process = [
  ["01", "Anfrage", "Sie beschreiben uns Objekt, Bedarf und gewünschte Leistung."],
  ["02", "Besichtigung", "Wir klären den Aufwand persönlich und transparent vor Ort."],
  ["03", "Offerte", "Sie erhalten ein verständliches, individuell abgestimmtes Angebot."],
  ["04", "Umsetzung", "Unser Team übernimmt zuverlässig und nach dem vereinbarten Plan."],
];
// Bis belastbare Nachweise vorliegen, nicht veröffentlichen:
// 5/5 Service & Betreuung · 5/5 Sorgfalt & Qualität · 100+ zufriedene Kundinnen und Kunden
const servicePromises = [
  "Direkte Ansprechpersonen",
  "Persönlich geführtes Schweizer Unternehmen",
  "Individuelle Einsatzpläne",
  "Klare und verständliche Offerten",
  "Flexible Einzel- und Dauereinsätze",
];
const homepageServices = [
  "Hauswartung",
  "Unterhaltsreinigung",
  "Büroreinigung",
  "Praxisreinigung",
  "Umzugs- und Endreinigung",
  "Bau- und Umbaureinigung",
  "Fenster- und Glasreinigung",
  "Treppenhausreinigung",
  "Grund- und Spezialreinigung",
  "Umgebungspflege",
  "Winterdienst",
  "Tiefgaragenreinigung",
];

export default function Home() {
  return (
    <main id="main-content" className="home-page">
      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow light">Hauswartung und Reinigung in Bern, Freiburg und Umgebung</p>
            <h1>Saubere, gepflegte und zuverlässig betreute Immobilien.</h1>
            <p className="hero-lead">Amdrix übernimmt Hauswartung, Unterhaltsreinigung, Umzugsreinigung, Baureinigung, Fensterreinigung und Spezialreinigungen für Verwaltungen, Unternehmen, Gewerbe und Privatkundschaft.</p>
            <div className="hero-actions"><Link href="/kontakt#offerte" className="button button-accent">Unverbindliche Offerte anfragen</Link><a href={`tel:${company.phoneHref}`} className="button hero-call-button">Direkt anrufen</a></div>
            <div className="hero-trust"><span>Direkte Ansprechperson</span><span>Flexible Einsatzzeiten</span><span>Klare Kommunikation</span></div>
          </div>
          <div className="hero-media" data-reveal>
            <div className="video-frame" data-media-slot="short-video" data-parallax="0.045"><video autoPlay muted loop playsInline preload="metadata" poster={assetPath("/assets/cleaning-action-poster.jpg")} aria-label="Amdrix Mitarbeiter bei der professionellen Reinigung"><source src={assetPath("/assets/cleaning-action.mp4")} type="video/mp4" /></video><span className="media-label">Amdrix im Einsatz</span></div>
            <div className="hero-photo-card" data-media-slot="homepage-desktop-mobile" data-parallax="-0.085"><img src={assetPath("/assets/clean-room.jpg")} alt="Professionell gereinigter Innenraum" width="1200" height="1600" /></div>
            <div className="hero-note" data-parallax="-0.12"><strong>Persönlich.</strong><span>Von der Anfrage bis zur Ausführung.</span></div>
          </div>
        </div>
      </section>
      <nav className="mobile-quick-actions" aria-label="Schnellkontakt">
        <a href={`tel:${company.phoneHref}`}>Anrufen</a>
        <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <Link href="/kontakt#offerte">Offerte</Link>
      </nav>
      <section className="audience-strip" aria-label="Kundengruppen"><div className="shell audience-inner"><span>Privatkundschaft</span><span>Verwaltungen</span><span>Unternehmen</span><span>Gewerbe</span><span>Liegenschaften</span></div></section>
      <section className="client-segment client-segment-business" aria-labelledby="business-clients-title">
        <div className="shell client-segment-inner" data-reveal>
          <div><p className="eyebrow light">Geschäftskundschaft</p><h2 id="business-clients-title">Für Verwaltungen und Unternehmen</h2></div>
          <div><p>Regelmässige Hauswartung, Unterhaltsreinigung und Objektbetreuung mit klaren Abläufen und direkter Kommunikation.</p><Link href="/kontakt#offerte" className="button button-accent">Offerte für Unternehmen anfragen</Link></div>
        </div>
      </section>
      <section className="client-segment client-segment-private" aria-labelledby="private-clients-title">
        <div className="shell client-segment-inner" data-reveal>
          <div><p className="eyebrow">Privatkundschaft</p><h2 id="private-clients-title">Für Privatkundschaft</h2></div>
          <div><p>Umzugs-, End-, Fenster- und Spezialreinigungen individuell nach Objekt und Termin.</p><Link href="/kontakt#offerte" className="button button-dark">Private Reinigung anfragen</Link></div>
        </div>
      </section>
      <section className="section section-intro">
        <div className="shell intro-grid"><div data-reveal><p className="eyebrow">Warum Amdrix</p><h2>Professioneller Service beginnt mit Verantwortung.</h2></div><div className="intro-copy" data-reveal><p>Wir kümmern uns um Immobilien, als wären es unsere eigenen. Mit sorgfältiger Ausführung, flexiblen Lösungen und verlässlicher Kommunikation schaffen wir Resultate, die im Alltag spürbar sind.</p><Link href="/ueber-uns" className="text-link">Amdrix kennenlernen <span aria-hidden="true">→</span></Link></div></div>
        <div className="shell values-grid">{valuePoints.map((item) => <article className="value-card" key={item.number} data-reveal><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>
      <section className="metrics-section" aria-labelledby="metrics-title">
        <div className="metrics-orb metrics-orb-one" data-parallax="0.08" aria-hidden="true" />
        <div className="metrics-orb metrics-orb-two" data-parallax="-0.11" aria-hidden="true" />
        <div className="shell metrics-heading" data-reveal>
          <div><p className="eyebrow light">Darauf können Sie zählen</p><h2 id="metrics-title">Persönlicher Service. Klar organisiert.</h2></div>
          <p>Verlässliche Betreuung, verständliche Abläufe und Leistungen, die zu Ihrem Objekt und Bedarf passen.</p>
        </div>
        <div className="shell metrics-grid promise-grid-cards">
          {servicePromises.map((promise, index) => <article className="metric-card promise-card" key={promise} data-reveal style={{ transitionDelay: `${index * 70}ms` }}><span className="promise-mark" aria-hidden="true">✓</span><h3 className="metric-label">{promise}</h3><span className="metric-arrow" aria-hidden="true">↗</span></article>)}
        </div>
      </section>
      <section className="section services-section" id="leistungen">
        <div className="shell section-heading" data-reveal><div><p className="eyebrow light">Unsere Leistungen</p><h2>Alles, was Ihre Immobilie braucht.</h2></div><p>Zwei Leistungsbereiche, ein Qualitätsanspruch: zuverlässig, transparent und individuell organisiert.</p></div>
        <div className="shell service-overview-grid" aria-label="Leistungsübersicht">
          {homepageServices.map((service, index) => <article className="service-overview-card" key={service} data-reveal style={{ transitionDelay: `${(index % 4) * 55}ms` }}><span>{String(index + 1).padStart(2, "0")}</span><h3>{service}</h3></article>)}
        </div>
        <div className="shell service-feature-grid">
          <article className="service-feature" data-reveal><div className="service-image"><img src={assetPath("/assets/team.jpg")} alt="Amdrix Team bei einem Einsatz an einer Liegenschaft" width="1200" height="1600" data-parallax="0.035" /><span>01</span></div><div className="service-content"><p className="eyebrow">Liegenschaftsservice</p><h3>Hauswartung</h3><p>Für Ordnung, Werterhalt und einen reibungslosen Betrieb – innen, aussen und rund um Ihre Liegenschaft.</p><ul className="check-list"><li>Kontrollgänge & Präsenzdienst</li><li>Innen-, Aussen- & Umgebungspflege</li><li>Kleinunterhalt & Winterdienst</li></ul><Link href="/hauswartung" className="button button-outline">Hauswartung entdecken</Link></div></article>
          <article className="service-feature reverse" data-reveal><div className="service-image"><img src={assetPath("/assets/storefront.jpg")} alt="Sauber gereinigte Gewerbefläche und Glasfront" width="1800" height="1350" data-parallax="-0.03" /><span>02</span></div><div className="service-content"><p className="eyebrow">Sauberkeit mit System</p><h3>Reinigung</h3><p>Professionelle Reinigung für Wohnungen, Büros, Praxen, Liegenschaften und Gewerbeflächen.</p><ul className="check-list"><li>Unterhalts- & Liegenschaftsreinigung</li><li>Umzugs-, End- & Baureinigung</li><li>Fenster-, Glas- & Spezialreinigung</li></ul><Link href="/reinigung" className="button button-outline">Reinigung entdecken</Link></div></article>
        </div>
      </section>
      <section className="section work-section before-after-section" id="vorher-nachher">
        <div className="shell section-heading dark-text" data-reveal><div><p className="eyebrow">Vorher. Nachher. Amdrix.</p><h2>Der Unterschied liegt im Detail.</h2></div><p>Aus hartnäckigen Verschmutzungen wird ein sauberer, gepflegter Abschluss – sorgfältig bis in die Ecken.</p></div>
        <div className="shell comparison-layout">
          <div className="comparison-copy" data-reveal>
            <span className="comparison-index">01 / 01</span>
            <p className="eyebrow">Detailreinigung</p>
            <h3>Wand, Fugen & Sockelleisten</h3>
            <p>Gerade an Kanten und Übergängen zeigt sich echte Sorgfalt. Amdrix entfernt sichtbare Rückstände gründlich und bringt auch anspruchsvolle Detailbereiche wieder in einen gepflegten Zustand.</p>
            <ul className="comparison-list"><li>Rückstände gezielt entfernt</li><li>Kanten und Fugen sorgfältig gereinigt</li><li>Sichtbar gepflegtes Endergebnis</li></ul>
            <Link href="/projekte" className="text-link">Weitere Projekte <span aria-hidden="true">→</span></Link>
          </div>
          <div className="comparison-pair" data-reveal>
            <figure className="comparison-card comparison-before"><div className="comparison-image"><img src={assetPath("/assets/detail-before.jpg")} alt="Verschmutzte Wandkante und Sockelleiste vor der Detailreinigung" /></div><figcaption><span>Vorher</span><strong>Verschmutzte Kanten & Ablagerungen</strong></figcaption></figure>
            <span className="comparison-arrow" aria-hidden="true">→</span>
            <figure className="comparison-card comparison-after"><div className="comparison-image"><img src={assetPath("/assets/detail-after.jpg")} alt="Gereinigte Wandkante und Sockelleiste nach der Detailreinigung" /></div><figcaption><span>Nachher</span><strong>Saubere Fugen & gepflegte Abschlüsse</strong></figcaption></figure>
          </div>
        </div>
      </section>
      <section className="section process-section"><div className="shell process-layout"><div className="process-heading" data-reveal><p className="eyebrow">So arbeiten wir</p><h2>Ein klarer Weg zur passenden Lösung.</h2><p>Persönlich beraten, transparent angeboten und zuverlässig umgesetzt – ohne unnötige Umwege.</p></div><div className="process-list">{process.map(([number, title, text]) => <article key={number} data-reveal><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
      <section className="section about-teaser"><div className="shell about-teaser-grid"><div className="about-photo" data-reveal><img src={assetPath("/assets/team.jpg")} alt="Das Amdrix Team" width="1200" height="1600" data-parallax="0.045" /></div><div className="about-copy" data-reveal><p className="eyebrow">Persönlich geführt</p><h2>Verantwortung bleibt bei uns nicht anonym.</h2><p>Amdrix ist ein inhabergeführtes Schweizer Unternehmen. Das bedeutet für unsere Kundschaft: kurze Wege, direkte Kommunikation und ein Team, das für seine Arbeit einsteht.</p><Link href="/ueber-uns" className="button button-dark">Mehr über Amdrix</Link></div></div></section>
      <section className="cta-section"><div className="shell cta-inner" data-reveal><div><p className="eyebrow light">Bereit für eine gepflegte Immobilie?</p><h2>Erzählen Sie uns, was Sie brauchen.</h2></div><div className="cta-actions"><Link href="/kontakt#offerte" className="button button-accent">Offerte anfragen</Link><a href="tel:+41774826682" className="text-link light-link">+41 77 482 66 82</a></div></div></section>
    </main>
  );
}
