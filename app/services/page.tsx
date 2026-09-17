import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/content";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Finance, Compliance & CFO Services for Startups",
  description: "Explore 16 connected capabilities for Indian startups: bookkeeping, tax, GST, payroll, company secretarial, virtual CFO, fundraising and IPO readiness.",
  path: "/services",
});

const servicesJsonLd = {
  "@type": "ItemList",
  name: "Finoveda startup finance capabilities",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: absoluteUrl(`/services/${service.slug}`),
  })),
};

export default function ServicesPage() {
  return <>
    <JsonLd data={[breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]), servicesJsonLd]} />
    <section className="capability-index-hero">
      <div className="shell">
        <div className="capability-index-grid">
          <Reveal><span className="eyebrow">Finoveda capability register / 2026</span><h1>Not a menu of services.<br /><em>One operating system.</em></h1></Reveal>
          <Reveal className="capability-index-note" delay={.08}><span>How to read this</span><p>Each capability below shows the operating signal it should improve, the artefact that makes the work visible and the stage at which it becomes useful.</p></Reveal>
        </div>
        <Reveal className="capability-index-stats" delay={.12}>
          <div><strong>16</strong><span>connected capabilities</span></div>
          <div><strong>04</strong><span>company stages</span></div>
          <div><strong>01</strong><span>accountable finance room</span></div>
          <div><strong>∞</strong><span>context carried forward</span></div>
        </Reveal>
      </div>
    </section>
    <section className="section services-all"><div className="shell">
      <Reveal className="capability-gallery-head">
        <div><span>Capability gallery</span><strong>16 connected disciplines</strong></div>
        <p>Open any operating view to see the mandate, working rhythm and exact outputs.</p>
        <div className="gallery-legend"><span><i /> Illustrative signal</span><span>Formation → Scale</span></div>
      </Reveal>
      <ServiceGrid />
    </div></section>
    <section className="section independence-note"><div className="shell independence-grid">
      <Reveal><span className="eyebrow eyebrow--light">Independence, said early</span><h2>The right combination.<br /><em>Lawfully structured.</em></h2></Reveal>
      <Reveal delay={.08}><p>A statutory auditor cannot also provide certain bookkeeping, internal-audit, advisory or outsourced finance services to the same company. We define that boundary before the engagement—not after—and coordinate cleanly with an independent auditor where required.</p><ul><li><Check /> Scope mapped before appointment</li><li><Check /> No conflicted mandates</li><li><Check /> One coordinated operating rhythm</li></ul></Reveal>
    </div></section>
    <section className="section slim-cta"><div className="shell"><h2>Not sure where the boundary sits?</h2><p>Bring the current setup. We’ll map the cleanest model.</p><Link href="/contact" className="button button--dark">Talk to us <ArrowUpRight /></Link></div></section>
  </>;
}
