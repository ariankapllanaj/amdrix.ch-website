import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SiteEffects from "@/components/SiteEffects";
import { assetPath } from "@/lib/site-paths";
import { company, companyStructuredData } from "@/lib/company";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.amdrix.ch"),
  title: { default: `${company.name} | Hauswartung & Reinigung`, template: `%s | ${company.name}` },
  description: `Professionelle Hauswartung und Reinigung. ${company.serviceRegion}`,
  keywords: ["Hauswartung Schweiz", "Gebäudereinigung", "Unterhaltsreinigung", "Umzugsreinigung", "Liegenschaftsservice", "Amdrix"],
  openGraph: {
    title: company.name,
    description: "Zuverlässige Betreuung, saubere Ausführung und persönliche Lösungen für Ihre Liegenschaft.",
    type: "website", locale: "de_CH", siteName: company.name,
    images: [{ url: assetPath("/assets/storefront.jpg"), width: 1800, height: 1350 }],
  },
  other: { "codex-preview": "development" },
  icons: { icon: assetPath("/assets/favicon.png"), shortcut: assetPath("/assets/favicon.png") },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de-CH">
      <body className={geist.variable}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(companyStructuredData).replace(/</g, "\\u003c") }} />
        <a className="skip-link" href="#main-content">Zum Inhalt springen</a>
        <SiteEffects />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
