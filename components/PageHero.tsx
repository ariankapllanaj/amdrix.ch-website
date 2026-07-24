import Link from "next/link";
import { assetPath } from "@/lib/site-paths";

type PageHeroProps = { eyebrow: string; title: string; text: string; image: string; imageAlt: string };
export default function PageHero({ eyebrow, title, text, image, imageAlt }: PageHeroProps) {
  return <section className="page-hero"><div className="shell page-hero-grid"><div data-reveal><p className="eyebrow light">{eyebrow}</p><h1>{title}</h1><p>{text}</p><Link href="/kontakt#offerte" className="button button-accent">Offerte anfragen</Link></div><div className="page-hero-image" data-reveal><img src={assetPath(image)} alt={imageAlt} /></div></div></section>;
}
