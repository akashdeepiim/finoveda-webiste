import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHead, Cta } from "@/components/Page";
import Icon from "@/components/Icon";
import { BookCallButton, HcButton, SvcCard } from "@/components/ui";
import { S, SERVICES, SEG_SLUG, segBySlug } from "@/lib/content";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const dynamicParams = false;
export function generateStaticParams() { return Object.values(SEG_SLUG).map(segment => ({ segment })); }

export async function generateMetadata({ params }: { params: Promise<{ segment: string }> }): Promise<Metadata> {
  const g = segBySlug((await params).segment);
  if (!g) return {};
  const n = SERVICES.filter(s => s.segs.includes(g.id)).length;
  return meta({ title: `Services for ${g.name.toLowerCase()}`, description: `${g.blurb} ${n} FinoVeda services for ${g.name.toLowerCase()}, each showing who does the work and who signs.`, path: `/services/for/${SEG_SLUG[g.id]}` });
}

export default async function SegmentPage({ params }: { params: Promise<{ segment: string }> }) {
  const g = segBySlug((await params).segment);
  if (!g) notFound();
  const st = await getSettings();
  const list = SERVICES.filter(s => s.segs.includes(g.id));
  const path = `/services/for/${SEG_SLUG[g.id]}`;
  const fams = S.families.filter(f => list.some(s => s.fam === f.id));
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: g.name, path }]} title={`Services for ${g.name.toLowerCase()}`} lede={g.blurb}
        label={`${list.length} services`} path={path} description={g.blurb} type="CollectionPage" />
      <section className="wrap">
        {fams.map(f => <section key={f.id} className="famblock" aria-labelledby={`fh-${f.id}`}>
          <div className="famhead"><span className="ib"><Icon name={f.icon} /></span><div><h2 id={`fh-${f.id}`}>{f.name}</h2><p className="muted small">{f.blurb}</p></div></div>
          <div className="svcgrid">{list.filter(s => s.fam === f.id).map(s => <SvcCard key={s.id} s={s} />)}</div>
        </section>)}
      </section>
      <section className="wrap sec tight">
        <h2 className="h3" style={{ marginBottom: 18 }}>Other kinds of client</h2>
        <div className="row">{S.segments.filter(x => SEG_SLUG[x.id] && x.id !== g.id).map(x => <Link key={x.id} className="chip link" href={`/services/for/${SEG_SLUG[x.id]}`}><Icon name={x.icon} /> {x.name}</Link>)}</div>
      </section>
      <Cta title="See where you stand first." text="Five minutes, no documents. The Health Check shows where your books, compliance and funding readiness stand.">
        <HcButton className="btn btn-mint" /><BookCallButton url={st.bookingUrl} className="btn btn-ghost-light" />
      </Cta>
    </>
  );
}
