import Link from "next/link";
export default function QuoteCta({ title = "Welche Unterstützung braucht Ihre Immobilie?" }: { title?: string }) {
  return <section className="cta-section compact-cta"><div className="shell cta-inner" data-reveal><div><p className="eyebrow light">Unverbindlich anfragen</p><h2>{title}</h2></div><div className="cta-actions"><Link href="/kontakt#offerte" className="button button-accent">Offerte erhalten</Link><a href="tel:+41774826682" className="text-link light-link">Direkt anrufen</a></div></div></section>;
}
