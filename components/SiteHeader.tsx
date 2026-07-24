"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { assetPath } from "@/lib/site-paths";
import { company } from "@/lib/company";

const links = [
  { href: "/", label: "Startseite" },
  { href: "/hauswartung", label: "Hauswartung" },
  { href: "/reinigung", label: "Reinigung" },
  { href: "/projekte", label: "Projekte" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <>
      <div className="topbar">
        <div className="shell topbar-inner">
          <span>{company.serviceRegion}</span>
          <div className="topbar-links"><span>Mo–Fr · 07:00–18:00</span><a href={`tel:${company.phoneHref}`}>{company.phone}</a></div>
        </div>
      </div>
      <header className="site-header">
        <div className="shell header-inner">
          <Link href="/" className="brand" aria-label="Amdrix Startseite">
            <img src={assetPath("/assets/logo-amdrix.jpg")} alt="Amdrix Hauswartung & Reinigung" width="751" height="443" />
          </Link>
          <nav className="desktop-nav" aria-label="Hauptnavigation">
            {links.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return <Link key={link.href} href={link.href} className={active ? "active" : undefined}>{link.label}</Link>;
            })}
          </nav>
          <Link href="/kontakt#offerte" className="button button-sm header-cta">Offerte anfragen</Link>
          <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Menü schliessen" : "Menü öffnen"} onClick={() => setOpen((value) => !value)}><span /><span /></button>
        </div>
        <div id="mobile-navigation" className={`mobile-panel ${open ? "open" : ""}`}>
          <nav className="shell mobile-nav" aria-label="Mobile Navigation">
            {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}><span>{link.label}</span><span aria-hidden="true">↗</span></Link>)}
            <a className="mobile-phone" href="tel:+41774826682">Direkt anrufen · +41 77 482 66 82</a>
          </nav>
        </div>
      </header>
    </>
  );
}
