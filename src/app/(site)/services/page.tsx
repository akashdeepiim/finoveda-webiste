import Link from "next/link";
import { PageHead, Cta } from "@/components/Page";
import Icon from "@/components/Icon";
import { Badge, BookCallButton, HcButton } from "@/components/ui";
import ServiceFilter from "./ServiceFilter";
import { S, SERVICES, SEG_SLUG, ic } from "@/lib/content";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "Explore 27 finance and advisory topics in six families. Deliverables, responsibilities and dates are agreed for each engagement.";
export const metadata = meta({ title: "Services for every kind of client", description: DESC, path: "/services" });

export default async function Services() {
  const st = await getSettings();
  const fams = S.families.map(f => ({ ...f, svg: ic(f.icon), services: SERVICES.filter(s => s.fam === f.id).map(s => ({ id: s.id, name: s.name, short: s.short, badge: s.badge, segs: s.segs })) }));
  const badges = Object.fromEntries(Object.entries(S.badges).map(([k, v]) => [k, { label: v.label, tone: v.tone }]));
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} title="Services for every kind of client" path="/services" description={DESC}
        lede="Choose a client type or service family. Discuss what to include, who will do the work and when." label="27 services, six families" />
      <section className="wrap">
        <ServiceFilter segments={S.segments.map(s => ({ id: s.id, name: s.name, blurb: s.blurb, slug: SEG_SLUG[s.id] || "" }))} fams={fams} badges={badges} />
      </section>
      <section className="wrap sec">
        <div className="sec-head"><span className="label">Who signs what</span><h2 className="h2">We prepare. Independent professionals sign.</h2>
          <p className="lead">We agree who prepares, reviews and submits the work. An independent professional you appoint handles any reserved signature or attest work.</p></div>
        <div className="signs">{["fv", "mx", "pn", "ad"].map(b => <div className="card" key={b}><Badge b={b} /><p>{S.badges[b].long}</p></div>)}</div>
      </section>
      <section className="wrap sec tight">
        <div className="sec-head"><h2 className="h3">Services by client type</h2></div>
        <div className="segs">{S.segments.filter(s => SEG_SLUG[s.id]).map(s => <Link key={s.id} className="seg" href={`/services/for/${SEG_SLUG[s.id]}`}><Icon name={s.icon} /><span><b>{s.name}</b><small>{s.blurb}</small></span><Icon name="arrow-right" className="ic go" /></Link>)}</div>
      </section>
      <Cta title="Not sure where to start?" text="Use the Health Check to identify which records and decisions to discuss first.">
        <HcButton className="btn btn-mint" /><BookCallButton url={st.bookingUrl} className="btn btn-ghost-light" />
      </Cta>
    </>
  );
}
