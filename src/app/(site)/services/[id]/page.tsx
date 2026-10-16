import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHead, Cta, JsonLd } from "@/components/Page";
import Icon from "@/components/Icon";
import { Badge, BookCallButton, Faq, SvcCard, Ticks } from "@/components/ui";
import { S, SERVICES, SEG_SLUG, fam, svc } from "@/lib/content";
import { areaById } from "@/lib/library";
import { meta, ORG_ID, abs } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const dynamicParams = false;
export function generateStaticParams() { return SERVICES.map(s => ({ id: s.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const s = svc((await params).id);
  if (!s) return {};
  return meta({ title: `${s.name}: ${s.short}`, description: s.lead, path: `/services/${s.id}` });
}

export default async function ServicePage({ params }: { params: Promise<{ id: string }> }) {
  const s = svc((await params).id);
  if (!s) notFound();
  const st = await getSettings();
  const f = fam(s.fam)!;
  const segs = S.segments.filter(x => s.segs.includes(x.id));
  const related = SERVICES.filter(x => x.fam === s.fam && x.id !== s.id).slice(0, 3);
  const faqs = ["acc", "tax"].includes(s.fam) ? S.faq : [S.faq[0], S.faq[3]].filter(Boolean);
  const areas = s.areas.map(areaById).filter(Boolean) as NonNullable<ReturnType<typeof areaById>>[];
  const path = `/services/${s.id}`;
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: f.name, path: `/services#${f.id}` }, { name: s.name, path }]}
        title={s.name} lede={s.lead} label={f.name} path={path} description={s.lead}
        extraLd={[{ "@type": "Service", "@id": abs(path) + "#service", name: s.name, description: s.lead, serviceType: f.name, provider: { "@id": ORG_ID }, areaServed: s.fam === "acc" ? ["IN", "AE", "SA", "OM", "BH"] : "IN", url: abs(path) }]}>
        <div className="row" style={{ marginTop: 6 }}><Badge b={s.badge} /></div>
        <div className="row" style={{ marginTop: 6 }}><Link className="btn btn-primary" href={`/contact?service=${s.id}`}>Ask about this service</Link><BookCallButton url={st.bookingUrl} /></div>
      </PageHead>
      <section className="wrap sec tight"><div className="grid2">
        <div className="card"><h2 className="h4">What we do</h2><div style={{ marginTop: 16 }}><Ticks list={s.does} /></div></div>
        <div className="card tinted"><h2 className="h4">What you receive</h2><div style={{ marginTop: 16 }}><Ticks list={s.gets} icon="file-text" /></div></div>
      </div></section>
      <section className="wrap sec tight"><div className="grid2 gap-lg">
        <div><h2 className="h3" style={{ marginBottom: 16 }}>Who it is for</h2><div className="row">{segs.map(x => SEG_SLUG[x.id] ? <Link key={x.id} className="chip link" href={`/services/for/${SEG_SLUG[x.id]}`}><Icon name={x.icon} /> {x.name}</Link> : <span key={x.id} className="chip"><Icon name={x.icon} /> {x.name}</span>)}</div></div>
        <div><h2 className="h3" style={{ marginBottom: 16 }}>Who signs</h2><p>{S.badges[s.badge].long}</p>{s.note ? <p className="muted" style={{ marginTop: 10 }}>{s.note}</p> : null}</div>
      </div></section>
      {areas.length ? <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 18 }}>The law behind it</h2>
        <div className="auto">{areas.map(a => <Link key={a.id} className="area" href={`/law-library/${a.id}`}><Icon name={a.icon} /><span><b>{a.name}</b><small>{a.tagline || `Law as at ${a.lawAsAt}`}</small></span></Link>)}</div></section> : null}
      <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 8 }}>Common questions</h2><Faq qs={faqs} />
        <JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} /></section>
      {related.length ? <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 18 }}>Also in {f.name}</h2><div className="svcgrid">{related.map(x => <SvcCard key={x.id} s={x} />)}</div></section> : null}
      <Cta title={`Talk to us about ${s.name.toLowerCase()}.`} text="Tell us about your business. We usually reply within one working day.">
        <Link className="btn btn-mint" href={`/contact?service=${s.id}`}>Ask about this service</Link><BookCallButton url={st.bookingUrl} className="btn btn-ghost-light" />
      </Cta>
    </>
  );
}
