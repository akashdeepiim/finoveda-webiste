import type { Metadata } from "next";
import { type Service, veritasWorkflows } from "@/lib/content";

export const siteConfig = {
  name: "Finoveda",
  url: "https://www.finoveda.com",
  email: "info@finoveda.com",
  defaultTitle: "Finoveda | Startup Finance, Reporting & Advisory",
  description:
    "Bookkeeping, close, compliance tracking and management reporting in Veritas. Discuss finance and advisory support for your Indian startup.",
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
  return pageMetadata({ title, description: service.short, path: `/services/${service.slug}` });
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

export function servicePageJsonLd(service: Service) {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: service.title,
    url,
    description: service.short,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    isPartOf: { "@id": `${siteConfig.url}/#website` },
  };
}

export const startupFinanceFaq = [
  {
    question: "What does Finoveda handle for startups?",
    answer: `${veritasWorkflows} We confirm which workflows and advisory work fit your needs, who will do the work and on what schedule in the written engagement.`,
  },
  {
    question: "When should a startup bring in a structured finance function?",
    answer:
      "The right time is before the next complexity arrives: incorporation, the first employees, institutional funding, multi-state operations, cross-border activity, diligence or listing preparation. The scope should match the stage rather than waiting for a year-end clean-up.",
  },
  {
    question: "What happens in the free finance diagnostic?",
    answer:
      "We discuss your current setup, what is changing and which records or decisions need attention first. If there is a fit, we can propose a written scope and schedule. There is no obligation to continue.",
  },
  {
    question: "Can the same firm provide bookkeeping and statutory audit services?",
    answer:
      "The permitted scope depends on the appointment and applicable independence requirements. Before work begins, we clarify who prepares the evidence and who is responsible for any independent audit or sign-off.",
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
