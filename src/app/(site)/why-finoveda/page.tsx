import { PageHead, Cta, JsonLd } from "@/components/Page";
import Icon from "@/components/Icon";
import { BookCallButton, CONTROLS, COST_LINE, Faq, HcButton, PARTNER_NOTE, Ticks } from "@/components/ui";
import { S } from "@/lib/content";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "Why FinoVeda: one ledger under every report, the law applied every month, independence built in, and a 0.97 confidence floor on every document read.";
export const metadata = meta({ title: "Why FinoVeda", description: DESC, path: "/why-finoveda" });

export default async function Why() {
  const st = await getSettings();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Why FinoVeda", path: "/why-finoveda" }]} title="Why FinoVeda" path="/why-finoveda" description={DESC}
        lede={`A platform-led back office, built by people who know the law. ${COST_LINE}`} />
      <section className="wrap sec tight"><h2 className="sr">What sets FinoVeda apart</h2>
        <div className="moat">
          <div className="plate floor">
            <span className="chip mintline">Data Management Algorithm</span>
            <div className="fig num" aria-hidden="true">0.97</div>
            <h3>The confidence floor for every document we read.</h3>
            <p>Our Data Management Algorithm reads every bill and statement into fields. Below 0.97, a person checks every field. Nothing posts without a staff click, and a partner signs off the close.</p>
          </div>
          {S.moat.map(m => <div className="card moatc" key={m.title}><Icon name={m.icon} /><h3 className="h4">{m.title}</h3><p className="muted">{m.text}</p></div>)}
        </div>
      </section>
      <section className="wrap sec">
        <div className="sec-head"><span className="label">The comparison</span><h2 className="h2">Against an in-house team</h2></div>
        <div className="compare">
          <div className="col them"><h3>In-house team</h3><Ticks list={S.compareThem} icon="minus-circle" /></div>
          <div className="col us"><h3>FinoVeda</h3><Ticks list={S.compareUs} icon="check-circle" /></div>
        </div>
        <p className="small muted" style={{ marginTop: 16 }}>This is FinoVeda&rsquo;s view, not a promise of savings. Your proposal shows the fee before you sign.</p>
      </section>
      <section className="wrap sec tight"><div className="grid2 gap-lg">
        <div className="stack"><h2 className="h2">Controls you can see</h2><p className="lead">Built into the way the work runs, not added at year end.</p><p className="small muted">{PARTNER_NOTE}</p></div>
        <Ticks list={CONTROLS} icon="shield-check" />
      </div></section>
      <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 8 }}>Common questions</h2><Faq qs={S.faq} />
        <JsonLd data={{ "@type": "FAQPage", mainEntity: S.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} /></section>
      <Cta title="Put it to the test." text="Five minutes, no documents. See where your books and compliance stand today.">
        <HcButton className="btn btn-mint" /><BookCallButton url={st.bookingUrl} className="btn btn-ghost-light" />
      </Cta>
    </>
  );
}
