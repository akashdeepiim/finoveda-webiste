import type { Metadata } from "next";
import { ArrowUpRight, Check, Clock3, FileSearch, Layers3, Radar, Route, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Startup Finance Diagnostic",
  description: "Request a free Finoveda diagnostic across your startup’s books, tax, compliance, cap table and finance rhythm, with a practical priority map.",
  path: "/contact",
});

export default function ContactPage() {
  return <>
    <section className="contact-page"><div className="shell contact-grid">
      <Reveal className="contact-copy"><span className="eyebrow">Free finance diagnostic</span><h1>Start with the truth.<br /><em>Then build the system.</em></h1><p>Tell us where the company is and what is changing. We’ll arrive at the first conversation having thought about both.</p>
        <div className="contact-steps"><div><FileSearch /><span><strong>We read the setup</strong>Books, filings, cap table and current rhythm.</span></div><div><Route /><span><strong>We map the gaps</strong>What is clean, risky and about to matter.</span></div><div><Clock3 /><span><strong>You get a starting plan</strong>Scope, ownership and the next thirty days.</span></div></div>
        <aside><Check /> No obligation. No generic pitch. No hidden hourly meter.</aside>
      </Reveal>
      <Reveal className="form-shell" delay={.08}><div id="diagnostic-form" className="form-anchor" /><div className="form-label"><span>01</span><p>Tell us about the company</p></div><ContactForm /></Reveal>
    </div></section>

    <section className="why-finoveda">
      <div className="shell why-intro">
        <Reveal><span className="eyebrow eyebrow--light">Why partner with Finoveda</span><h2>You do not need another advisor.<br /><em>You need someone to own the whole picture.</em></h2></Reveal>
        <Reveal delay={.08}><p>Most financial problems do not begin inside a return. They begin in the gap between books, tax, payroll, governance and the decision a founder is making today. Finoveda closes those gaps before they become diligence findings, blocked credit or lost founder time.</p></Reveal>
      </div>
      <div className="shell why-grid">
        <Reveal className="why-card why-card--wide"><div className="why-card-icon"><Layers3 /></div><span>01 / Joined-up by design</span><h3>One set of numbers.<br />Every team aligned.</h3><p>Your books, tax, payroll, cap table and board reporting work from the same operating context—so you stop paying for reconciliation between advisors.</p><div className="mini-flow"><i>Books</i><b>→</b><i>Tax</i><b>→</b><i>Board</i><b>→</b><i>Decisions</i></div></Reveal>
        <Reveal className="why-card" delay={.05}><div className="why-card-icon"><Radar /></div><span>02 / Earlier signals</span><h3>Know before it becomes urgent.</h3><p>A fixed close and live compliance rhythm surfaces cash, credit and control issues while you still have choices.</p></Reveal>
        <Reveal className="why-card" delay={.1}><div className="why-card-icon"><ShieldCheck /></div><span>03 / Diligence-ready</span><h3>Your next round starts every month.</h3><p>Clean evidence, reconciled numbers and a maintained data room mean a term sheet does not trigger an archaeology project.</p></Reveal>
      </div>
      <Reveal className="shell why-proof">
        <div><strong>16</strong><span>connected capabilities</span></div>
        <div><strong>01</strong><span>named engagement lead</span></div>
        <div><strong>30</strong><span>days to steady state</span></div>
        <div><strong>0</strong><span>open-ended scopes</span></div>
      </Reveal>
      <Reveal className="shell why-close">
        <div><span>Start without the leap</span><h2>See the priority map first.<br /><em>Decide what to fix second.</em></h2></div>
        <a className="button button--light" href="#diagnostic-form">Request your diagnostic <ArrowUpRight /></a>
      </Reveal>
    </section>
  </>;
}
