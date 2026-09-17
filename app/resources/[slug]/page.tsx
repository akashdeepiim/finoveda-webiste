import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Clock3, ExternalLink } from "lucide-react";
import { InsightCard } from "@/components/InsightCard";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { insights } from "@/lib/insights";
import { services } from "@/lib/content";
import { absoluteUrl, breadcrumbJsonLd, organizationJsonLd, pageMetadata, siteConfig } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);
  if (!insight) return {};
  return pageMetadata({
    title: insight.searchTitle,
    description: insight.description,
    path: `/resources/${insight.slug}`,
    imagePath: `/resources/${insight.slug}/opengraph-image`,
  });
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const insightIndex = insights.findIndex((item) => item.slug === slug);
  if (insightIndex < 0) notFound();
  const insight = insights[insightIndex];
  const relatedInsight = insights[(insightIndex + 1) % insights.length];
  const relatedServices = insight.relatedServices
    .map((serviceSlug) => services.find((service) => service.slug === serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  const articleJsonLd = {
    "@type": "Article",
    "@id": `${absoluteUrl(`/resources/${insight.slug}`)}#article`,
    headline: insight.title,
    description: insight.description,
    datePublished: insight.publishedAt,
    dateModified: insight.updatedAt,
    author: { "@id": organizationJsonLd["@id"] },
    publisher: { "@id": organizationJsonLd["@id"] },
    mainEntityOfPage: absoluteUrl(`/resources/${insight.slug}`),
    image: absoluteUrl("/opengraph-image"),
    inLanguage: "en-IN",
    articleSection: insight.category,
    about: relatedServices.map((service) => service.title),
    citation: insight.sources.map((source) => source.url),
  };

  const faqJsonLd = {
    "@type": "FAQPage",
    mainEntity: insight.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={[
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Resources", path: "/resources" },
          { name: insight.title, path: `/resources/${insight.slug}` },
        ]),
        articleJsonLd,
        faqJsonLd,
      ]} />

      <article>
        <header className="article-hero">
          <div className="shell">
            <Link className="back-link" href="/resources"><ArrowLeft /> All field notes</Link>
            <div className="article-hero-grid">
              <Reveal>
                <span className="eyebrow eyebrow--light">{insight.category}</span>
                <h1>{insight.title}</h1>
                <p>{insight.description}</p>
              </Reveal>
              <Reveal className="article-dossier" delay={0.08}>
                <span>Field note</span>
                <strong>FV / {String(insightIndex + 1).padStart(2, "0")}</strong>
                <div><Clock3 /><span>{insight.readTime}<small>Reading time</small></span></div>
                <div><span>{new Date(insight.updatedAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })}<small>Last updated</small></span></div>
                <div><span>Finoveda<small>Prepared by</small></span></div>
              </Reveal>
            </div>
          </div>
        </header>

        <div className="article-answer"><div className="shell article-answer-grid"><span>Direct answer</span><p>{insight.answer}</p></div></div>

        <div className="section article-body"><div className="shell article-layout">
          <aside className="article-aside">
            <div><span>In this field note</span>{insight.sections.map((section, index) => <a href={`#section-${index + 1}`} key={section.title}>0{index + 1} {section.title}</a>)}</div>
            <Link href="/contact" className="article-aside-cta"><span>Apply it to your company</span><strong>Free finance diagnostic</strong><ArrowUpRight /></Link>
          </aside>

          <div className="article-content">
            <section className="article-takeaways" aria-labelledby="takeaway-heading">
              <span>Executive takeaways</span><h2 id="takeaway-heading">If you remember four things</h2>
              <ul>{insight.takeaways.map((item) => <li key={item}><Check />{item}</li>)}</ul>
            </section>

            {insight.sections.map((section, index) => (
              <section className="article-section" id={`section-${index + 1}`} key={section.title}>
                <span className="eyebrow">{section.eyebrow}</span>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && <ul>{section.bullets.map((item) => <li key={item}><Check />{item}</li>)}</ul>}
                {section.matrix && <div className="article-matrix-wrap"><table className="article-matrix"><thead><tr>{section.matrix.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.matrix.rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>}
                {section.callout && <aside className="article-callout"><span>{section.callout.label}</span><p>{section.callout.text}</p></aside>}
              </section>
            ))}

            <section className="article-sources" aria-labelledby="sources-heading">
              <span className="eyebrow">Primary reference trail</span>
              <h2 id="sources-heading">Check the operating view against the source</h2>
              <p>Official systems and primary materials change. These links are the starting point for confirming the current position relevant to a specific company.</p>
              <div>{insight.sources.map((source) => <a href={source.url} target="_blank" rel="noreferrer" key={source.url}><span>{source.publisher}</span><strong>{source.label}</strong><ExternalLink /></a>)}</div>
            </section>

            <section className="article-faq" aria-labelledby="article-faq-heading">
              <span className="eyebrow">Common questions</span>
              <h2 id="article-faq-heading">The short version</h2>
              {insight.faqs.map((item, index) => <details key={item.question} open={index === 0}><summary>{item.question}</summary><p>{item.answer}</p></details>)}
            </section>

            <section className="article-related-services" aria-labelledby="related-services-heading">
              <span className="eyebrow">Related Finoveda capabilities</span>
              <h2 id="related-services-heading">Put the field note to work</h2>
              <div>{relatedServices.map((service) => <Link href={`/services/${service.slug}`} key={service.slug}><span>{service.number}</span><strong>{service.title}</strong><ArrowUpRight /></Link>)}</div>
            </section>

            <p className="article-editorial-note">Prepared by {siteConfig.name} from its connected finance-room operating model and the primary references linked above. Scope and obligations should be checked against the current facts of the company.</p>
          </div>
        </div></div>
      </article>

      <section className="section next-insight"><div className="shell"><span>Read next</span><InsightCard insight={relatedInsight} featured /></div></section>
    </>
  );
}
