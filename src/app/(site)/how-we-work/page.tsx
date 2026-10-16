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

const DESC = "How FinoVeda runs your books on Veritas, its own platform: onboarding, records, reading, posting, close and reports in one place, with packages, client modules and the controls you can see.";
export const metadata = meta({ title: "How we work: one platform, one ledger, every month", description: DESC, path: "/how-we-work" });

export default async function HowWeWork() {
  const st = await getSettings();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "How we work", path: "/how-we-work" }]} title="One platform, one ledger, every month" path="/how-we-work" description={DESC}
        label="FinoVeda Veritas" lede="Onboarding, records, reading, posting, close, reports and internal audit run in one place. You see each step, and nothing is keyed twice." />
      <div className="home hww">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: MONTH_HTML }} />
      </div>
      <section className="wrap sec">
        <div className="sec-head"><span className="label">Packages</span><h2 className="h2">Packages for bookkeeping clients</h2>
          <p className="lead">Start with Basic. Each add-on publishes with a label that says exactly what it is, so nobody mistakes a reference report for an audit.</p></div>
        <ol className="pkgs">{S.packages.map((p, i) => (
          <li key={p.id} className={`pkg${i === 0 ? " first" : ""}`}><span className="pn mono">{String(i).padStart(2, "0")}</span><div><h3>{p.name}</h3><p>{p.what}</p></div><p className="small lbl">{p.label}</p></li>
        ))}</ol>
        <p className="small muted" style={{ marginTop: 16, maxWidth: "60em" }}>Internal audit runs only when a FinoVeda partner calls it, monthly, quarterly, half-yearly or yearly. It is not a statutory audit. {PARTNER_NOTE}</p>
      </section>
      <div className="home hww">
        <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: MODULES_HTML }} />
      </div>
      <section className="wrap sec tight">
        <h2 className="h3" style={{ marginBottom: 16 }}>More add-ons</h2>
        <div className="row">{S.addons.map(a => <span key={a} className="chip line">{a}</span>)}</div>
        <div className="notice" style={{ marginTop: 26, maxWidth: 820 }}><Icon name="info" /><div><b>Already a client?</b> Open the Add-ons page in your portal and ask for a module. A partner or the IT admin switches it on and you are emailed when it is live. <Link href="/sign-in">Sign in</Link></div></div>
      </section>
      <section className="wrap sec"><div className="grid2 gap-lg">
        <div className="stack"><span className="label">Controls</span><h2 className="h2">Controls you can see</h2><p className="lead">The same controls an auditor would ask for, built into the way the work runs.</p></div>
        <Ticks list={CONTROLS} icon="shield-check" />
      </div></section>
      <Cta title="Want to see it on your own books?" text="Start with the Free Health Check. If it is a fit, we send a proposal from our rate card and you sign by OTP.">
        <HcButton className="btn btn-mint" /><BookCallButton url={st.bookingUrl} className="btn btn-ghost-light" />
      </Cta>
      <MonthEffects />
    </>
  );
}
