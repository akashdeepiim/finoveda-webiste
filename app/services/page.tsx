import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { services, veritasWorkflows } from "@/lib/content";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Startup Finance Workflows & Advisory Topics",
  description: "Explore Finoveda Veritas workflows and 16 finance topics for Indian startups. Advisory scope, deliverables and timing are agreed per engagement.",
  path: "/services",
});

const servicesJsonLd = {
  "@type": "ItemList",
  name: "Finoveda startup finance topics",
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
          <Reveal><span className="eyebrow">Finance and advisory</span><h1>Finance for your stage.<br /><em>A scope that fits.</em></h1></Reveal>
          <Reveal className="capability-index-note" delay={.08}><span>Finoveda Veritas</span><p>{veritasWorkflows}</p></Reveal>
        </div>
        <Reveal className="capability-index-stats" delay={.12}>
          <div><strong>16</strong><span>finance topics</span></div>
          <div><strong>04</strong><span>company stages</span></div>
          <div><strong>01</strong><span>written scope per engagement</span></div>
          <div><strong>Plan</strong><span>timing agreed with your team</span></div>
        </Reveal>
      </div>
    </section>
    <section className="section services-all"><div className="shell">
      <Reveal className="capability-gallery-head">
        <div><span>Topics to explore</span><strong>From books to transactions</strong></div>
        <p>Each topic shows what to discuss and examples of possible outputs. Your engagement sets the work, responsibilities and dates.</p>
        <div className="gallery-legend"><span><i /> Illustrative signal</span><span>Formation → Scale</span></div>
      </Reveal>
      <ServiceGrid />
    </div></section>
    <section className="section independence-note"><div className="shell independence-grid">
      <Reveal><span className="eyebrow eyebrow--light">Professional independence</span><h2>Clear responsibilities.<br /><em>Agreed up front.</em></h2></Reveal>
      <Reveal delay={.08}><p>Before work begins, we clarify who prepares records, who reviews them and who is responsible for filings or independent sign-off where applicable.</p><ul><li><Check /> Work agreed before appointment</li><li><Check /> Independence requirements considered</li><li><Check /> Submission and sign-off owners identified</li></ul></Reveal>
    </div></section>
    <section className="section slim-cta"><div className="shell"><h2>Not sure where the boundary sits?</h2><p>Bring the current setup. We’ll map the cleanest model.</p><Link href="/contact" className="button button--dark">Talk to us <ArrowUpRight /></Link></div></section>
  </>;
}
