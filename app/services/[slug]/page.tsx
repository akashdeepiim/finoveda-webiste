import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Clock3 } from "lucide-react";
import { services } from "@/lib/content";
import { capabilitySignals } from "@/lib/capabilitySignals";
import { CapabilityArtifact } from "@/components/CapabilityArtifact";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { breadcrumbJsonLd, serviceMetadata, servicePageJsonLd } from "@/lib/seo";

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
      servicePageJsonLd(service),
    ]} />
    <section className="service-hero"><div className="shell">
      <Link href="/services" className="back-link"><ArrowLeft /> All topics</Link>
      <div className="service-hero-grid">
        <Reveal className="service-title-block">
          <div className="service-symbol"><Icon /></div>
          <span className="eyebrow eyebrow--light">Topic {service.number} / 16</span>
          <h1>{service.title}</h1>
          <p>{service.intro}</p>
          <div className="service-stage-list">{service.stages.map((stage) => <span key={stage}>{stage}</span>)}</div>
        </Reveal>
        <Reveal className="service-artifact-wrap" delay={.08}><CapabilityArtifact service={service} /></Reveal>
      </div>
      <Reveal className="service-signal-strip" delay={.12}>
        <div><span>Example signal</span><strong>{signal.primary}</strong><small>{signal.primaryLabel}</small></div>
        <div><span>Example detail</span><strong>{signal.secondary}</strong><small>{signal.secondaryLabel}</small></div>
        <div><span>When to consider it</span><strong>{service.stages[0]}</strong><small>{service.when}</small></div>
      </Reveal>
    </div></section>
    <section className="section service-detail"><div className="shell service-detail-grid">
      <Reveal className="service-work"><span className="eyebrow">Planning the work</span><h2>What to discuss.<br /><em>What to agree.</em></h2><div className="numbered-list">{service.topics.map((item, i) => <div key={item}><span>0{i + 1}</span><p>{item}</p></div>)}</div></Reveal>
      <Reveal className="deliverable-card" delay={.1}><div className="deliverable-card-head"><span>Scope examples</span><b>FV—{service.number}</b></div><h3>Possible deliverables</h3><div>{service.exampleOutputs.map((item) => <p key={item}><Check />{item}</p>)}</div><aside><Clock3 /><span><small>Your engagement</small>We agree the deliverables, responsibilities and timing in writing.</span></aside><Link href="/contact#diagnostic-form" className="button button--dark deliverable-cta">Discuss this work <ArrowUpRight /></Link></Reveal>
    </div></section>
    <section className="section service-next"><div className="shell"><span>Next topic</span><Link href={`/services/${next.slug}`}><strong>{next.number}</strong><h2>{next.title}</h2><ArrowRight /></Link></div></section>
    <section className="section slim-cta"><div className="shell"><h2>Need this to work with the rest of finance?</h2><p>Bring your current setup so we can discuss where the work fits.</p><Link href="/contact" className="button button--dark">Discuss your setup <ArrowUpRight /></Link></div></section>
  </>;
}
