import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3 } from "lucide-react";
import { services } from "@/lib/content";
import { capabilitySignals } from "@/lib/capabilitySignals";
import { CapabilityArtifact } from "@/components/CapabilityArtifact";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { breadcrumbJsonLd, serviceJsonLd, serviceMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return serviceMetadata(service);
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const index = services.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const service = services[index];
  const signal = capabilitySignals[service.slug];
  const Icon = service.icon;
  const next = services[(index + 1) % services.length];
  return <>
    <JsonLd data={[
      breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
        { name: service.title, path: `/services/${service.slug}` },
      ]),
      serviceJsonLd(service),
    ]} />
    <section className="service-hero"><div className="shell">
      <Link href="/services" className="back-link"><ArrowLeft /> All capabilities</Link>
      <div className="service-hero-grid">
        <Reveal className="service-title-block">
          <div className="service-symbol"><Icon /></div>
          <span className="eyebrow eyebrow--light">Capability {service.number} / 16</span>
          <h1>{service.title}</h1>
          <p>{service.promise}</p>
          <div className="service-stage-list">{service.stages.map((stage) => <span key={stage}>{stage}</span>)}</div>
        </Reveal>
        <Reveal className="service-artifact-wrap" delay={.08}><CapabilityArtifact service={service} /></Reveal>
      </div>
      <Reveal className="service-signal-strip" delay={.12}>
        <div><span>Operating signal</span><strong>{signal.primary}</strong><small>{signal.primaryLabel}</small></div>
        <div><span>Secondary signal</span><strong>{signal.secondary}</strong><small>{signal.secondaryLabel}</small></div>
        <div><span>Best introduced</span><strong>{service.stages[0]}</strong><small>{service.when}</small></div>
      </Reveal>
    </div></section>
    <section className="section service-detail"><div className="shell service-detail-grid">
      <Reveal className="service-work"><span className="eyebrow">The operating brief</span><h2>Three moves.<br /><em>One accountable outcome.</em></h2><div className="numbered-list">{service.work.map((item, i) => <div key={item}><span>0{i + 1}</span><p>{item}</p></div>)}</div></Reveal>
      <Reveal className="deliverable-card" delay={.1}><div className="deliverable-card-head"><span>Output register</span><b>FV—{service.number}</b></div><h3>What lands in your data room</h3><div>{service.deliverables.map((item) => <p key={item}><Check />{item}</p>)}</div><aside><Clock3 /><span><small>When it matters</small>{service.when}</span></aside><Link href="/contact#diagnostic-form" className="button button--dark deliverable-cta">Discuss this capability <ArrowUpRight /></Link></Reveal>
    </div></section>
    <section className="section service-next"><div className="shell"><span>Next capability</span><Link href={`/services/${next.slug}`}><strong>{next.number}</strong><h2>{next.title}</h2><ArrowRight /></Link></div></section>
    <section className="section slim-cta"><div className="shell"><h2>Need this to work with the rest of finance?</h2><p>It will. That is the point of one operating team.</p><Link href="/contact" className="button button--dark">Discuss your setup <ArrowUpRight /></Link></div></section>
  </>;
}
