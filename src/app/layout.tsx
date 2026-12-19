import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Source_Code_Pro } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/data/site";
import { organizationGraph } from "@/lib/schema";
import "./globals.css";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas", display: "swap" });
const sourceCode = Source_Code_Pro({ weight: "500", subsets: ["latin"], variable: "--font-source-code", display: "swap" });

/** Optional Adobe Fonts web project ID (gives the real Effra font). */
const adobeKit = process.env.NEXT_PUBLIC_ADOBE_FONTS_KIT;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: site.name,
    url: "/",
    images: [{ url: "/images/site/header-bg.jpg", width: 1600, height: 900, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={`${bebas.variable} ${sourceCode.variable}`}>
      <head>{adobeKit && <link rel="stylesheet" href={`https://use.typekit.net/${adobeKit}.css`} />}</head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-black">
          Skip to Content
        </a>
        <main id="main">{children}</main>
        <SiteFooter />
        <JsonLd data={organizationGraph()} />
      </body>
    </html>
  );
}
