import "@fontsource-variable/host-grotesk";
import "@fontsource/fragment-mono";
import "./globals.css";
import "./pages.css";
// the cookie banner's styles (Policy Library file) ship with the site's own stylesheet, so they never hold up the first paint
import "../../public/assets/cookie-consent.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import { CartProvider } from "@/components/Cart";
import { LOGO_SVG } from "@/components/logo-svg";
import { S, SERVICES } from "@/lib/content";
import { getSettings } from "@/lib/settings";
import { SITE_URL } from "@/lib/env";
import { DEFAULT_DESC, ldJson, organization, website } from "@/lib/seo";
import { IC } from "@/components/icons-client";

export async function generateMetadata(): Promise<Metadata> {
  const st = await getSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: "FinoVeda | Finance, By The Book.", template: "%s | FinoVeda" },
    description: DEFAULT_DESC,
    applicationName: "FinoVeda",
    icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/assets/favicon.svg", type: "image/svg+xml" }], apple: "/assets/apple-touch-icon.png" },
    openGraph: { siteName: "FinoVeda", locale: "en_IN", type: "website" },
    twitter: { card: "summary_large_image" },
    verification: st.gscVerification ? { google: st.gscVerification } : undefined,
    formatDetection: { telephone: false },
  };
}
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: [{ media: "(prefers-color-scheme: light)", color: "#F7F5EF" }, { media: "(prefers-color-scheme: dark)", color: "#0B1A33" }] };

/* the theme a visitor chose is applied before paint, read from fv_prefs (set only with functional consent) */
const THEME = `try{var m=document.cookie.match(/(?:^|; )fv_prefs=([^;]*)/);if(m){var t=JSON.parse(decodeURIComponent(m[1])).theme;if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}}catch(e){}`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const st = await getSettings();
  const ga = st.ga4Id;
  const consent = {
    policyVersion: "1.0", cookiePolicyUrl: "/legal/cookies", logEndpoint: "/api/consent-log",
    nonEssentialCookies: [{ name: "fv_prefs", category: "functional" }, { name: "_ga", category: "analytics" }, ...(ga ? [{ name: "_ga_" + ga.replace(/^G-/, ""), category: "analytics" }] : [])],
    reloadOnWithdraw: true,
  };
  const fams = S.families.map(f => ({ id: f.id, name: f.name, services: SERVICES.filter(s => s.fam === f.id).map(s => ({ id: s.id, name: s.name })) }));
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <script dangerouslySetInnerHTML={{ __html: `window.FVConsentConfig=Object.assign(${JSON.stringify(consent)},{cookieDomain:/(^|\\.)finoveda\\.com$/.test(location.hostname)?".finoveda.com":""});` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([organization(st), website()]) }} />
      </head>
      <body>
        <CartProvider>
          <Header logo={LOGO_SVG} fams={fams} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer st={st} logo={LOGO_SVG} />
        </CartProvider>
        <a className="wa" href={`https://wa.me/${st.whatsapp}`} target="_blank" rel="noopener" aria-label="Chat with FinoVeda on WhatsApp"><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: IC["whatsapp-logo"] || "" }} /></a>
        <Script src={`/assets/cookie-consent.js?v=${process.env.NEXT_PUBLIC_CC_VERSION || "1"}`} strategy="afterInteractive" />
        <Suspense fallback={null}><Analytics id={ga} /></Suspense>
      </body>
    </html>
  );
}
