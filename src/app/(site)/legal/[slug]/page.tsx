import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import DocToc, { CookieSettingsButton, PrintButton } from "@/components/DocToc";
import { meta } from "@/lib/seo";
import idx from "@content/legal/index.json";
import terms from "@content/legal/terms.json";
import privacy from "@content/legal/privacy.json";
import cookies from "@content/legal/cookies.json";
import disclaimer from "@content/legal/disclaimer.json";
import refunds from "@content/legal/refunds.json";
import delivery from "@content/legal/delivery.json";
import dataProtection from "@content/legal/data-protection.json";

type Doc = { title: string; description: string; meta: string; toc: string; html: string; slug: string; ref: string; short: string; version: string; effective: string; updated: string };
const DOCS: Record<string, Doc> = { terms, privacy, cookies, disclaimer, refunds, delivery, "data-protection": dataProtection } as Record<string, Doc>;
const ISO = (d: string) => { const m = /^(\d{1,2}) (\w+) (\d{4})$/.exec(d || ""); if (!m) return undefined; const mo = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"].indexOf(m[2]) + 1; return mo ? `${m[3]}-${String(mo).padStart(2, "0")}-${m[1].padStart(2, "0")}` : undefined; };

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(DOCS).map(slug => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = DOCS[(await params).slug];
  return d ? meta({ title: d.title, description: d.description, path: `/legal/${d.slug}` }) : {};
}

export default async function LegalDoc({ params }: { params: Promise<{ slug: string }> }) {
  const d = DOCS[(await params).slug];
  if (!d) notFound();
  const path = `/legal/${d.slug}`;
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Legal", path: "/legal" }, { name: d.short, path }]} title={d.title} path={path} description={d.description}
        extraLd={[{ "@type": "DigitalDocument", name: d.title, version: d.version, datePublished: ISO(d.effective), dateModified: ISO(d.updated), publisher: { "@id": "https://www.finoveda.com/#organization" }, url: "https://www.finoveda.com" + path }]}>
        <p className="doc-meta" dangerouslySetInnerHTML={{ __html: d.meta }} />
        <div className="row page-actions">{d.slug === "cookies" ? <CookieSettingsButton /> : null}<PrintButton /></div>
      </PageHead>
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="doc-layout">
          <aside><DocToc html={d.toc} /></aside>
          <article className="prose legal" aria-label={d.title} dangerouslySetInnerHTML={{ __html: d.html }} />
        </div>
      </section>
      <section className="wrap sec tight">
        <h2 className="h4" style={{ marginBottom: 14 }}>Other notices</h2>
        <ul className="legal-links">{(idx as { slug: string; short: string }[]).filter(x => x.slug !== d.slug).map(x => <li key={x.slug}><Link href={`/legal/${x.slug}`}>{x.short}</Link></li>)}
          <li><Link href="/contact#grievance-officer">Grievance Officer</Link></li></ul>
      </section>
    </>
  );
}
