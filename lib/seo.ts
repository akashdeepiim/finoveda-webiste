import type { Metadata } from "next";
import type { Service } from "@/lib/content";

export const siteConfig = {
  name: "Finoveda",
  url: "https://www.finoveda.com",
  email: "info@finoveda.com",
  defaultTitle: "Finoveda | Finance & CFO Services for Indian Startups",
  description:
    "Connected bookkeeping, tax, compliance, virtual CFO, fundraising and IPO-readiness services for Indian startups—from incorporation to scale.",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

function socialTitle(title: string) {
  return title.includes(siteConfig.name) ? title : `${title} | ${siteConfig.name}`;
}

export function pageMetadata({
  title,
  description,
  path,
  imagePath = "/opengraph-image",
}: {
  title: string;
  description: string;
  path: string;
  imagePath?: string;
}): Metadata {
  const canonical = absoluteUrl(path);
  const shareTitle = socialTitle(title);
  const shareImage = absoluteUrl(imagePath);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: siteConfig.name,
      title: shareTitle,
      description,
      images: [{ url: shareImage, width: 1200, height: 630, alt: shareTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [shareImage],
    },
  };
}

export function serviceMetadata(service: Service): Metadata {
  const title = `${service.title} for Indian Startups`;
  const combined = `${service.short} ${service.promise}`;
  const description = combined.length <= 158
    ? combined
    : `${combined.slice(0, 155).replace(/\s+\S*$/, "")}…`;

  return pageMetadata({ title, description, path: `/services/${service.slug}` });
}

export const organizationJsonLd = {
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: `${siteConfig.url}/`,
  logo: absoluteUrl("/icon.svg"),
  description: siteConfig.description,
  email: siteConfig.email,
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer enquiries",
    email: siteConfig.email,
    availableLanguage: ["English"],
  },
  knowsAbout: [
    "startup accounting",
    "bookkeeping",
    "Indian tax compliance",
    "GST",
    "company secretarial compliance",
    "virtual CFO services",
    "fundraising readiness",
    "IPO readiness",
  ],
};

export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: `${siteConfig.url}/`,
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: "en-IN",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd(service: Service) {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(`/services/${service.slug}`)}#service`,
    name: service.title,
    serviceType: service.title,
    url: absoluteUrl(`/services/${service.slug}`),
    description: service.short,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: { "@type": "Country", name: "India" },
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Indian startups and growth companies",
    },
    category: "Financial, compliance and CFO services",
  };
}

export const startupFinanceFaq = [
  {
    question: "What does Finoveda handle for startups?",
    answer:
      "Finoveda connects bookkeeping, accounting, tax, GST, payroll, company secretarial work, virtual CFO support, fundraising readiness and IPO-readiness work in one operating rhythm.",
  },
  {
    question: "When should a startup bring in a structured finance function?",
    answer:
      "The right time is before the next complexity arrives: incorporation, the first employees, institutional funding, multi-state operations, cross-border activity, diligence or listing preparation. The scope should match the stage rather than waiting for a year-end clean-up.",
  },
  {
    question: "What happens in the free finance diagnostic?",
    answer:
      "Finoveda reviews the current setup across books, filings, cap table and operating rhythm, identifies what is clean, risky and likely to matter next, and proposes a practical starting scope. There is no obligation to continue.",
  },
  {
    question: "Can the same firm provide bookkeeping and statutory audit services?",
    answer:
      "Not in every situation. Independence requirements can prevent a statutory auditor from providing certain bookkeeping, internal-audit, advisory or outsourced finance services to the same company. Finoveda maps the boundary before appointment and coordinates with an independent auditor where required.",
  },
] as const;

export const faqJsonLd = {
  "@type": "FAQPage",
  mainEntity: startupFinanceFaq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};
