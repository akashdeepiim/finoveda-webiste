import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/400.css";
import "./globals.css";
import "./system.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, organizationJsonLd, siteConfig, websiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.defaultTitle, template: "%s | Finoveda" },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "financial services",
  keywords: [
    "startup accounting India",
    "bookkeeping services for startups",
    "virtual CFO India",
    "startup compliance services",
    "GST compliance for startups",
    "fundraising readiness",
    "IPO readiness India",
  ],
  alternates: { canonical: `${siteConfig.url}/` },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    url: `${siteConfig.url}/`,
    images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: siteConfig.defaultTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    images: [absoluteUrl("/opengraph-image")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="describedby" href="/llms.txt" type="text/markdown" />
        <link rel="alternate" href="/feed.xml" type="application/rss+xml" title="Finoveda field notes" />
      </head>
      <body>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
