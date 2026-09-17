import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Journey } from "@/components/Journey";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Startup Finance by Stage: Formation to IPO",
  description: "See the accounting, tax, compliance and CFO support an Indian startup needs at formation, seed, growth and scale—and when to introduce it.",
  path: "/startup-journey",
});

export default function JourneyPage() {
  return <>
    <PageIntro eyebrow="The startup lifecycle" title={<>The finance function should change <em>before the company does.</em></>} copy="We staff for the stage you are entering so the cap table, books and filings already support the next round—instead of being rebuilt for it." aside={<Link className="text-link" href="/contact">Find your starting point <ArrowUpRight /></Link>} />
    <section className="section journey-full"><div className="shell"><Journey /></div></section>
    <section className="section engagement-rhythm"><div className="shell">
      <Reveal className="section-head"><div><span className="eyebrow">How an engagement starts</span><h2>Thirty days to<br /><em>steady state.</em></h2></div><p>Switching advisors should cost you about four hours—not four weekends.</p></Reveal>
      <div className="rhythm-grid">
        {[{n:"01",t:"Diagnostic",d:"We read the books, filings and cap table."},{n:"02",t:"Scope",d:"Written scope, named team and fixed rhythm."},{n:"03",t:"Transition",d:"Access, handover, clean-up and live calendar."},{n:"04",t:"Steady state",d:"Close, filings and MIS on fixed dates."}].map((item, i) => <Reveal className="rhythm-card" delay={i*.05} key={item.n}><span>{item.n}</span><h3>{item.t}</h3><p>{item.d}</p>{i < 3 && <i>→</i>}</Reveal>)}
      </div>
    </div></section>
    <section className="section monthly-section"><div className="shell monthly-grid">
      <Reveal><span className="eyebrow eyebrow--light">Every month, without asking</span><h2>Your operating baseline.</h2></Reveal>
      <Reveal delay={.08}><ul><li><Check /> Books closed and reconciled by a fixed working day</li><li><Check /> GST, TDS and payroll filed with evidence in your folder</li><li><Check /> P&L, cash, burn and runway—with written commentary</li><li><Check /> One tracker showing done, due and at risk</li></ul></Reveal>
    </div></section>
  </>;
}
