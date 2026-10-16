import Link from "next/link";
import { PageHead } from "@/components/Page";
import Icon from "@/components/Icon";
import { meta } from "@/lib/seo";
import idx from "@content/legal/index.json";

const DESC = "FinoVeda's legal notices: Terms of Service, Privacy Policy, Cookie Policy, Disclaimer, Data Privacy and Protection Policy, refunds and delivery of digital goods.";
export const metadata = meta({ title: "Legal notices and policies", description: DESC, path: "/legal" });

type Row = { slug: string; ref: string; title: string; short: string; subtitle: string; version: string; effective: string };

export default function LegalHub() {
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Legal", path: "/legal" }]} title="Legal notices and policies" path="/legal" description={DESC} type="CollectionPage"
        lede="The terms on which you use this website, the portal and the store, and how FinoVeda handles personal data. Each notice shows its version and the date it took effect." />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <ol className="legalidx">{(idx as Row[]).map(d => (
          <li key={d.slug}><Link href={`/legal/${d.slug}`}>
            <span className="mono ref">{d.ref}</span>
            <span className="t"><b>{d.title}</b><small>{d.subtitle}</small></span>
            <span className="mono v">Version {d.version} · {d.effective}</span>
            <Icon name="arrow-right" className="ic go" />
          </Link></li>
        ))}</ol>
        <div className="grid2" style={{ marginTop: 34 }}>
          <div className="card"><h2 className="h4">Cookie settings</h2><p className="muted" style={{ margin: "8px 0 16px" }}>Change which optional cookies this site may use, at any time.</p><button type="button" className="btn btn-ghost btn-sm" data-fv-cookie-settings>Cookie settings</button></div>
          <div className="card"><h2 className="h4">Grievance Officer and privacy requests</h2><p className="muted" style={{ margin: "8px 0 16px" }}>Complaints, questions about your personal data, or a request to see, correct or erase it.</p>
            <div className="row"><Link className="btn btn-ghost btn-sm" href="/contact#grievance-officer">Grievance Officer</Link><Link className="btn btn-ghost btn-sm" href="/contact/privacy-request">Make a privacy request</Link></div></div>
        </div>
      </section>
    </>
  );
}
