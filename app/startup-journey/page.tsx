import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Journey } from "@/components/Journey";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Startup Finance by Stage | Formation to Scale",
  description: "Explore finance priorities at formation, seed, growth and scale. Agree the scope, handover and reporting schedule for your engagement.",
  path: "/startup-journey",
});

export default function JourneyPage() {
  return <>
    <PageIntro eyebrow="The startup lifecycle" title={<>The finance function should change <em>before the company does.</em></>} copy="Start with the records and decisions your next stage depends on. We agree the work, responsibilities and timing around your company’s priorities." aside={<Link className="text-link" href="/contact">Find your starting point <ArrowUpRight /></Link>} />
    <section className="section journey-full"><div className="shell"><Journey /></div></section>
    <section className="section engagement-rhythm"><div className="shell">
      <Reveal className="section-head"><div><span className="eyebrow">How an engagement starts</span><h2>Plan the handover.<br /><em>Set the rhythm.</em></h2></div><p>Handover timing depends on access, the state of your records and who needs to be involved.</p></Reveal>
      <div className="rhythm-grid">
        {[{n:"01",t:"Diagnostic",d:"Discuss the current setup and immediate needs."},{n:"02",t:"Scope",d:"Agree deliverables, responsibilities and dates."},{n:"03",t:"Transition",d:"Plan access, records and the work to hand over."},{n:"04",t:"Ongoing work",d:"Review close, compliance and reporting on the agreed schedule."}].map((item, i) => <Reveal className="rhythm-card" delay={i*.05} key={item.n}><span>{item.n}</span><h3>{item.t}</h3><p>{item.d}</p>{i < 3 && <i>→</i>}</Reveal>)}
      </div>
    </div></section>
    <section className="section monthly-section"><div className="shell monthly-grid">
      <Reveal><span className="eyebrow eyebrow--light">Workflows to plan around</span><h2>Your operating baseline.</h2></Reveal>
      <Reveal delay={.08}><ul><li><Check /> Bookkeeping, bank reconciliation and close</li><li><Check /> Due dates and filing status for supported obligations</li><li><Check /> P&L, cash, burn and runway reports</li><li><Check /> Audit evidence packs for review</li></ul></Reveal>
    </div></section>
  </>;
}
