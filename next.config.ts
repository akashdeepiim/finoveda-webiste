import type { NextConfig } from "next";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

/* The cookie banner script is versioned by its content, so browsers can keep it for a year and still pick up a change at once. */
const CC_VERSION = createHash("sha256").update(readFileSync("./public/assets/cookie-consent.js")).digest("hex").slice(0, 12);

/* Old finoveda.com addresses (the previous Next.js site) and the review copy's hash routes map to the new pages.
   Every one is a 301, as asked; Next.js would otherwise answer 308 for permanent redirects. */
const R = (source: string, destination: string) => ({ source, destination, statusCode: 301 as const });
const OLD = [
  R("/services/entity-setup-structuring", "/services/setup"),
  R("/services/bookkeeping-accounting", "/services/books"),
  R("/services/audit-assurance", "/services/panel"),
  R("/services/internal-audit-risk", "/services/ia"),
  R("/services/direct-tax-transfer-pricing", "/services/dtax"),
  R("/services/gst-indirect-tax", "/services/gst"),
  R("/services/payroll-labour", "/services/payroll"),
  R("/services/company-secretarial", "/services/cosec"),
  R("/services/virtual-cfo", "/services/vcfo"),
  R("/startup-journey", "/services/for/startups"),
  R("/resources", "/blog"),
  R("/resources/virtual-cfo-startups-india", "/services/vcfo"),
  R("/resources/investor-due-diligence-checklist-india", "/services/dd"),
  R("/resources/startup-month-end-close-checklist", "/how-we-work"),
  R("/resources/:slug*", "/blog"),
  R("/privacy", "/legal/privacy"),
  R("/terms", "/legal/terms"),
  R("/cookies", "/legal/cookies"),
  R("/disclaimer", "/legal/disclaimer"),
  R("/legal/terms.html", "/legal/terms"),
  R("/legal/privacy.html", "/legal/privacy"),
  R("/legal/cookies.html", "/legal/cookies"),
  R("/legal/disclaimer.html", "/legal/disclaimer"),
  R("/legal/refunds.html", "/legal/refunds"),
  R("/legal/delivery.html", "/legal/delivery"),
  R("/legal/data-protection.html", "/legal/data-protection"),
  R("/legal/index.html", "/legal"),
  R("/contact-grievance", "/contact#grievance-officer"),
  R("/contact-grievance.html", "/contact#grievance-officer"),
  R("/platform", "/how-we-work"),
  R("/veritas", "/how-we-work"),
  R("/library", "/law-library"),
  R("/library/:path*", "/law-library/:path*"),
  R("/why", "/why-finoveda"),
  R("/partners", "/for-professional-firms"),
  R("/signin", "/sign-in"),
  R("/login", "/sign-in"),
];


/* Content Security Policy: where the pages may load scripts, styles, images and connections from.
   Scripts: this site, Google's tag (only after analytics consent) and Cloudflare's bot check. Next.js streams small inline
   scripts with each page, so inline scripts stay allowed; everything external not listed here is blocked. */
const SUPA = "https://rgjhisxrhqozjkkysxyy.supabase.co";
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${SUPA} https://www.googletagmanager.com https://*.google-analytics.com`,
  "font-src 'self' data:",
  `connect-src 'self' ${SUPA} https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://challenges.cloudflare.com`,
  "frame-src https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "rgjhisxrhqozjkkysxyy.supabase.co", pathname: "/storage/v1/object/public/media/**" }],
  },
  env: { NEXT_PUBLIC_CC_VERSION: CC_VERSION },
  // the stylesheet goes inside each page instead of a separate file that holds up the first paint on slow phones
  experimental: { serverActions: { bodySizeLimit: "5mb" }, inlineCss: true },
  // share-card fonts are read from disk when a new card is drawn at run time
  outputFileTracingIncludes: { "/**": ["./src/assets/og/*.woff"] },
  async headers() {
    return [
      { source: "/:path*", headers: [
        { key: "Content-Security-Policy", value: CSP },
        { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      ] },
      // the brand files change rarely; the cookie banner script is versioned (?v=) so it can be kept for a year
      { source: "/assets/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
      { source: "/assets/cookie-consent.js", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  async redirects() {
    return [
      // one host: the apex goes to www, so every page has a single canonical address
      { source: "/:path*", has: [{ type: "host", value: "finoveda.com" }], destination: "https://www.finoveda.com/:path*", statusCode: 301 },
      ...OLD,
    ];
  },
};
export default nextConfig;
