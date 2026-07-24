export default function LegalPage({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated?: string; children: React.ReactNode }) {
  return <main id="main-content"><section className="legal-hero"><div className="shell" data-reveal><p className="eyebrow light">{eyebrow}</p><h1>{title}</h1>{updated && <p>Stand: {updated}</p>}</div></section><section className="section legal-section"><article className="shell legal-content">{children}</article></section></main>;
}
