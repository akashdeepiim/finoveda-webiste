import "server-only";
import type { Metadata } from "next";
import { SITE_URL } from "./env";

export const BRAND = "FinoVeda";
export const DEFAULT_DESC = "FinoVeda runs your books, compliance and reports on Veritas, its own platform, checked against the law every month. Free Business Health Check, law library, handbooks and formats.";

/** One title, one description, one canonical per page; Open Graph and Twitter follow from them. */
export function meta(o: { title: string; description: string; path: string; image?: string; noindex?: boolean; type?: "website" | "article"; published?: string; modified?: string }): Metadata {
  const url = SITE_URL + (o.path === "/" ? "/" : o.path);
  const title = o.title.includes(BRAND) ? o.title : `${o.title} | ${BRAND}`;
  const images = o.image ? [{ url: o.image, width: 1200, height: 630, alt: o.title }] : undefined;
  return {
    title: { absolute: title },
    description: o.description,
    alternates: { canonical: url },
    robots: o.noindex ? { index: false, follow: true } : undefined,
    openGraph: { type: o.type || "website", url, title, description: o.description, siteName: BRAND, locale: "en_IN", ...(images ? { images } : {}),
      ...(o.type === "article" ? { publishedTime: o.published, modifiedTime: o.modified || o.published } : {}) },
    twitter: { card: "summary_large_image", title, description: o.description, ...(images ? { images: images.map(i => i.url) } : {}) },
  };
}

export const ORG_ID = SITE_URL + "/#organization";
export const WEBSITE_ID = SITE_URL + "/#website";

export function organization(s: { email: string; mobile: string; phone: string; governanceEmail: string }) {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: "FinoVeda",
    legalName: "FINOVEDA PRIVATE LIMITED",
    url: SITE_URL + "/",
    logo: SITE_URL + "/assets/finoveda-icon-512.png",
    image: SITE_URL + "/assets/finoveda-share.png",
    slogan: "Finance, By The Book.",
    email: s.email,
    telephone: s.mobile,
    foundingDate: "2026-09-30",
    identifier: { "@type": "PropertyValue", propertyID: "CIN", value: "U70200DL2026PTC471184" },
    address: { "@type": "PostalAddress", streetAddress: "105, Laxman Palace, 19 Veer Savarkar Block, Shakarpur", addressLocality: "Delhi", addressRegion: "Delhi", postalCode: "110092", addressCountry: "IN" },
    areaServed: ["IN", "AE", "SA", "OM", "BH"],
    contactPoint: [
      { "@type": "ContactPoint", contactType: "customer service", email: s.email, telephone: s.mobile, areaServed: "IN", availableLanguage: ["en", "hi"] },
      { "@type": "ContactPoint", contactType: "grievance redressal", email: s.governanceEmail, areaServed: "IN", availableLanguage: "en" },
    ],
  };
}

export function website() {
  return { "@type": "WebSite", "@id": WEBSITE_ID, url: SITE_URL + "/", name: "FinoVeda", inLanguage: "en-IN", publisher: { "@id": ORG_ID } };
}

export type Crumb = { name: string; path?: string };
export function breadcrumbs(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.path ? { item: SITE_URL + (c.path === "/" ? "/" : c.path) } : {}) })),
  };
}

export function webpage(o: { path: string; name: string; description: string; type?: string; crumbs?: Crumb[]; extra?: Record<string, unknown> }) {
  const url = SITE_URL + (o.path === "/" ? "/" : o.path);
  return {
    "@type": o.type || "WebPage", "@id": url + "#webpage", url, name: o.name, description: o.description, inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID }, publisher: { "@id": ORG_ID },
    ...(o.crumbs ? { breadcrumb: breadcrumbs(o.crumbs) } : {}), ...(o.extra || {}),
  };
}

export const abs = (p: string) => SITE_URL + p;

/** Serialises JSON-LD for a <script type="application/ld+json">, safe inside HTML. */
export function ldJson(graph: unknown[] | Record<string, unknown>) {
  const data = Array.isArray(graph) ? { "@context": "https://schema.org", "@graph": graph } : { "@context": "https://schema.org", ...graph };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
