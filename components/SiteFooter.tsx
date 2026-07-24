import Link from "next/link";
import { assetPath } from "@/lib/site-paths";
import { company } from "@/lib/company";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <div className="footer-logo-wrap"><img src={assetPath("/assets/logo-amdrix.jpg")} alt="Amdrix Hauswartung & Reinigung" width="751" height="443" /></div>
          <p>Professionelle Hauswartung und Reinigung für gepflegte Immobilien, starke erste Eindrücke und spürbare Entlastung.</p><p>{company.serviceRegion}</p>
          <div className="footer-socials" aria-label="Offizielle Profile und WhatsApp"><a href={company.socialProfiles.instagram} target="_blank" rel="noopener noreferrer">Instagram</a><a href={company.socialProfiles.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a><a href={company.socialProfiles.facebook} target="_blank" rel="noopener noreferrer">Facebook</a><a href={company.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp</a></div>
        </div>
        <div><p className="footer-title">Navigation</p><div className="footer-links"><Link href="/hauswartung">Hauswartung</Link><Link href="/reinigung">Reinigung</Link><Link href="/projekte">Projekte</Link><Link href="/ueber-uns">Über uns</Link><Link href="/kontakt">Kontakt</Link></div></div>
        <div><p className="footer-title">Kontakt</p><div className="footer-contact"><p><strong>{company.name}</strong><br />{company.legalForm} · Inhaber: {company.owner}<br />{company.streetAddress}<br />{company.postalCode} {company.locality}<br />Sitz: {company.registeredOffice}<br />UID: {company.uid}</p><a href={`tel:${company.phoneHref}`}>{company.phone}</a><a href={`mailto:${company.email}`}>{company.email}</a></div></div>
        <div><p className="footer-title">Öffnungszeiten</p><div className="footer-hours"><p><span>Montag–Freitag</span><strong>07:00–18:00</strong></p><p><span>Samstag</span><strong>08:00–12:00</strong></p><p><span>Sonntag</span><strong>Geschlossen</strong></p></div></div>
      </div>
      <div className="shell footer-bottom"><p>© {new Date().getFullYear()} {company.name}. Alle Rechte vorbehalten.</p><div><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link><Link href="/agb">AGB</Link></div></div>
    </footer>
  );
}
