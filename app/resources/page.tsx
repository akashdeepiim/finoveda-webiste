import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { InsightCard } from "@/components/InsightCard";
import { JsonLd } from "@/components/JsonLd";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { insights } from "@/lib/insights";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Startup Finance Guides for Indian Founders",
  description: "Practical field notes on startup accounting, virtual CFO services, monthly close and investor due diligence for Indian founders and operators.",
  path: "/resources",
});

const collectionJsonLd = {
  "@type": "CollectionPage",
  "@id": `${absoluteUrl("/resources")}#collection`,
  name: "Finoveda startup finance field notes",
  description: "Practical operating guides for Indian startup founders and finance teams.",
  url: absoluteUrl("/resources"),
  hasPart: insights.map((insight) => ({
    "@type": "Article",
    headline: insight.title,
    url: absoluteUrl(`/resources/${insight.slug}`),
  })),
};

export default function ResourcesPage() {
  return (
    <>
      <JsonLd data={[
        breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }]),
        collectionJsonLd,
      ]} />
      <section className="insight-index-hero">
        <div className="shell insight-index-grid">
          <Reveal>
            <span className="eyebrow eyebrow--light">Finoveda field notes</span>
            <h1>Operating clarity for<br /><em>the next company stage.</em></h1>
          </Reveal>
          <Reveal className="insight-index-note" delay={0.08}>
            <span>Built for use, not traffic</span>
            <p>Decision frameworks, readiness checks and finance-room playbooks for Indian founders. Written around what must work—not a list of generic tips.</p>
          </Reveal>
        </div>
      </section>

      <section className="section insight-index-body">
        <div className="shell">
          <Reveal className="insight-feature-wrap"><InsightCard insight={insights[0]} featured /></Reveal>
          <Stagger className="insight-card-grid">
            {insights.slice(1).map((insight) => (
              <StaggerItem key={insight.slug}><InsightCard insight={insight} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section insight-method">
        <div className="shell insight-method-grid">
          <Reveal><span className="eyebrow eyebrow--light">How these notes are built</span><h2>Operational point of view.<br /><em>Primary sources underneath.</em></h2></Reveal>
          <Reveal delay={0.08}>
            <p>Each field note combines Finoveda’s connected finance-room model with links to the official systems and primary materials founders should verify against.</p>
            <ul><li><Check /> Clear answer before detail</li><li><Check /> Named operating outputs</li><li><Check /> Official reference trail</li><li><Check /> No invented case studies or claims</li></ul>
          </Reveal>
        </div>
      </section>

      <section className="section slim-cta"><div className="shell"><h2>Want the framework applied to your company?</h2><p>Bring the current setup. We’ll map the first practical moves.</p><Link href="/contact" className="button button--dark">Book a free diagnostic <ArrowUpRight /></Link></div></section>
    </>
  );
}
