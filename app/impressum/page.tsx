import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { company } from "@/lib/company";
export const metadata: Metadata = { title: "Impressum" };
export default function ImpressumPage() { return <LegalPage eyebrow="Rechtliche Angaben" title="Impressum" updated="25.07.2026">
  <h2>Betreiberin dieser Website</h2><p><strong>{company.name}</strong><br />Rechtsform: {company.legalForm}<br />Inhaber: {company.owner}<br />{company.streetAddress}<br />{company.postalCode} {company.locality}, Schweiz<br />Sitz: {company.registeredOffice}</p>
  <h2>Kontakt</h2><p>Telefon: <a href={`tel:${company.phoneHref}`}>{company.phone}</a><br />E-Mail: <a href={`mailto:${company.email}`}>{company.email}</a><br />Website: <a href={company.website}>www.amdrix.ch</a></p>
  <h2>Unternehmensidentifikation</h2><p>UID: {company.uid}</p>
  <h2>Geschäfts- und Korrespondenzadresse</h2><p>{company.streetAddress}<br />{company.postalCode} {company.locality}, Schweiz</p>
  <h2>Vertretungsberechtigte Person</h2><p>{company.owner}, Inhaber</p>
  <h2>Verantwortlich für den Inhalt</h2><p>{company.owner}<br />{company.streetAddress}<br />{company.postalCode} {company.locality}, Schweiz</p>
  <h2>Operative Leitung und Kundenbetreuung</h2><p>{company.operationsContact}</p>
  <h2>Haftungsausschluss</h2><p>Die Inhalte dieser Website werden mit grösstmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann dennoch keine Gewähr übernommen werden. Verweise und Links auf Websites Dritter liegen ausserhalb unseres Verantwortungsbereichs. Für deren Inhalte ist ausschliesslich der jeweilige Anbieter verantwortlich.</p>
  <h2>Urheberrechte</h2><p>Inhalte, Bilder und weitere Werke auf dieser Website unterliegen dem schweizerischen Urheberrecht. Eine Verwendung ausserhalb der gesetzlich zulässigen Grenzen bedarf der vorherigen schriftlichen Zustimmung der jeweiligen Rechteinhaber.</p>
</LegalPage>; }
