import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { assetPath } from "@/lib/site-paths";
import { company } from "@/lib/company";

export const metadata: Metadata = {
  title: "Kontakt & Offerte",
  description: `Kontaktieren Sie ${company.name} für eine unverbindliche Offerte für Hauswartung oder Reinigung.`,
};

export default function KontaktPage() {
  return <main id="main-content">
    <section className="contact-hero"><div className="shell contact-hero-grid"><div data-reveal><p className="eyebrow light">Kontakt & Offerte</p><h1>Wie können wir Sie entlasten?</h1></div><p data-reveal>Beschreiben Sie uns kurz Ihr Objekt und die gewünschte Leistung. Wir melden uns persönlich und besprechen die passende Lösung.</p></div></section>
    <section className="section contact-section" id="offerte"><div className="shell contact-layout">
      <div className="contact-form-wrap" data-reveal><p className="eyebrow">Unverbindliche Anfrage</p><h2>Erzählen Sie uns von Ihrem Auftrag.</h2><ContactForm /></div>
      <aside className="contact-sidebar" data-reveal>
        <div className="contact-card dark-card"><p className="eyebrow light">Direkter Kontakt</p><a className="contact-big-link" href={`tel:${company.phoneHref}`}>{company.phone}</a><a className="contact-big-link" href={`mailto:${company.email}`}>{company.email}</a><p><strong>{company.name}</strong><br />{company.legalForm} · Inhaber: {company.owner}<br />{company.streetAddress}<br />{company.postalCode} {company.locality}<br />Sitz: {company.registeredOffice}<br />UID: {company.uid}</p></div>
        <div className="contact-card"><p className="eyebrow">Öffnungszeiten</p><div className="hours-list"><p><span>Montag–Freitag</span><strong>07:00–18:00</strong></p><p><span>Samstag</span><strong>08:00–12:00</strong></p><p><span>Sonntag</span><strong>Geschlossen</strong></p></div></div>
        <div className="contact-image-card"><img src={assetPath("/assets/team.jpg")} alt="Amdrix Team" /><span>Persönlich für Sie da.</span></div>
      </aside>
    </div></section>
  </main>;
}
