import "./home.css";
import Link from "next/link";
import type { Metadata } from "next";
import HomeEffects from "./_home/HomeEffects";
import { HOME_TOP, HOME_CLOSE } from "./_home/body";
import { S, SERVICES } from "@/lib/content";
import { meta, webpage, ldJson, DEFAULT_DESC } from "@/lib/seo";

export const metadata: Metadata = meta({ title: "FinoVeda | Finance, By The Book.", description: DEFAULT_DESC, path: "/" });

export default function Home() {
  return (
    <div className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson([webpage({ path: "/", name: "FinoVeda | Finance, By The Book.", description: DEFAULT_DESC })]) }} />
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: HOME_TOP }} />
      <section className="sec idx" aria-labelledby="idx-h">
        <div className="wrap">
          <div className="sec-head"><span className="label">Services</span><h2 className="h2" id="idx-h">Twenty-seven services, one ledger under all of them.</h2>
            <p className="lead">{S.families.length} families, from bookkeeping to cross-border work. We prepare; where the law reserves a signature, an independent professional you appoint signs.</p></div>
          <div className="famidx">
            {S.families.map(f => (
              <div key={f.id} className="famcol">
                <h3><Link href={`/services#${f.id}`}>{f.name}</Link></h3>
                <ul>{SERVICES.filter(s => s.fam === f.id).map(s => <li key={s.id}><Link href={`/services/${s.id}`}>{s.name}</Link></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="row" style={{ marginTop: 34 }}><Link className="btn btn-primary" href="/services">All services</Link><Link className="btn btn-ghost" href="/law-library">Law library</Link><Link className="btn btn-ghost" href="/store">Handbooks and formats</Link></div>
        </div>
      </section>
      <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: HOME_CLOSE }} />
      <HomeEffects />
    </div>
  );
}
