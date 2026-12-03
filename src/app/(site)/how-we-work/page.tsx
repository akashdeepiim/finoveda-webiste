import "../../home.css";
import Link from "next/link";
import { PageHead, Cta } from "@/components/Page";
import Icon from "@/components/Icon";
import { BookCallButton, CONTROLS, HcButton, PARTNER_NOTE, Ticks } from "@/components/ui";
import MonthEffects from "../../_home/MonthEffects";
import { MONTH_HTML, MODULES_HTML } from "../../_home/body";
import { S } from "@/lib/content";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "Explore bookkeeping, bank reconciliation, close, compliance tracking and reporting in Veritas. Platform access, deliverables and timing are agreed per engagement.";
export const metadata = meta({ title: "How we work: from records to close", description: DESC, path: "/how-we-work" });

export default async function HowWeWork() {
  const st = await getSettings();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "How we work", path: "/how-we-work" }]} title="One ledger, from records to close" path="/how-we-work" description={DESC}
        label="FinoVeda Veritas" lede="Veritas supports bookkeeping, bank reconciliation, month-end close, compliance tracking, audit evidence packs and management reporting." />
      <div className="home hww">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: MONTH_HTML }} />
      </div>
      <section className="wrap sec">
        <div className="sec-head"><span className="label">Packages</span><h2 className="h2">Packages for bookkeeping clients</h2>
          <p className="lead">These are starting points for discussion. Your written engagement sets platform access, outputs, review responsibilities and frequency.</p></div>
        <ol className="pkgs">{S.packages.map((p, i) => (
          <li key={p.id} className={`pkg${i === 0 ? " first" : ""}`}><span className="pn mono">{String(i).padStart(2, "0")}</span><div><h3>{p.name}</h3><p>{p.what}</p></div><p className="small lbl">{p.label}</p></li>
        ))}</ol>
        <p className="small muted" style={{ marginTop: 16, maxWidth: "60em" }}>Agree any controls review or audit preparation and confirm who handles independent sign-off where required. {PARTNER_NOTE}</p>
      </section>
      <div className="home hww">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: MODULES_HTML }} />
      </div>
      <section className="wrap sec tight">
        <h2 className="h3" style={{ marginBottom: 16 }}>More topics to discuss</h2>
        <div className="row">{S.addons.map(a => <span key={a} className="chip line">{a}</span>)}</div>
        <div className="notice" style={{ marginTop: 26, maxWidth: 820 }}><Icon name="info" /><div><b>Already a client?</b> Sign in to access the workflows included in your engagement. <Link href="/sign-in">Sign in</Link></div></div>
      </section>
      <section className="wrap sec"><div className="grid2 gap-lg">
        <div className="stack"><span className="label">Controls</span><h2 className="h2">Controls you can see</h2><p className="lead">Controls available for the workflows included in your engagement.</p></div>
        <Ticks list={CONTROLS} icon="shield-check" />
      </div></section>
      <Cta title="Want to see it on your own books?" text="Start with the Free Health Check, then discuss what belongs in your written proposal.">
        <HcButton className="btn btn-mint" /><BookCallButton url={st.bookingUrl} className="btn btn-ghost-light" />
      </Cta>
      <MonthEffects />
    </>
  );
}
