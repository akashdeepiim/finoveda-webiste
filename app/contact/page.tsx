import type { Metadata } from "next";
import { ArrowUpRight, Check, Clock3, FileSearch, Layers3, Radar, Route, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Free Startup Finance Diagnostic",
  description: "Request a free conversation about your startup’s books, compliance and reporting. Discuss priorities and what to include in a written scope.",
  path: "/contact",
});

export default function ContactPage() {
  return <>
    <section className="contact-page"><div className="shell contact-grid">
      <Reveal className="contact-copy"><span className="eyebrow">Free finance diagnostic</span><h1>Start with the truth.<br /><em>Then build the system.</em></h1><p>Tell us where the company is and what is changing. We’ll discuss what needs attention first.</p>
        <div className="contact-steps"><div><FileSearch /><span><strong>Share the setup</strong>How you handle books, compliance and reporting.</span></div><div><Route /><span><strong>Identify the priorities</strong>Which records or decisions need attention first.</span></div><div><Clock3 /><span><strong>Discuss a starting scope</strong>Work, owners and timing if there is a fit.</span></div></div>
        <aside><Check /> Free initial conversation with no obligation to proceed.</aside>
      </Reveal>
      <Reveal className="form-shell" delay={.08}><div id="diagnostic-form" className="form-anchor" /><div className="form-label"><span>01</span><p>Tell us about the company</p></div><ContactForm /></Reveal>
    </div></section>

    <section className="why-finoveda">
      <div className="shell why-intro">
        <Reveal><span className="eyebrow eyebrow--light">Why partner with Finoveda</span><h2>Start with the books.<br /><em>See the whole picture.</em></h2></Reveal>
        <Reveal delay={.08}><p>Board reports, compliance reviews and audit evidence all depend on records you can reconcile. Start there, then decide which work belongs in your engagement.</p></Reveal>
      </div>
      <div className="shell why-grid">
        <Reveal className="why-card why-card--wide"><div className="why-card-icon"><Layers3 /></div><span>01 / From books to board</span><h3>Reconciled books.<br />Reports you can trace.</h3><p>Veritas supports ledger records, bank reconciliation, close and management reporting from the books.</p><div className="mini-flow"><i>Books</i><b>→</b><i>Close</i><b>→</b><i>Board</i><b>→</b><i>Decisions</i></div></Reveal>
        <Reveal className="why-card" delay={.05}><div className="why-card-icon"><Radar /></div><span>02 / Earlier signals</span><h3>See what needs attention.</h3><p>Use Veritas cash and runway reports and track the status of supported obligations.</p></Reveal>
        <Reveal className="why-card" delay={.1}><div className="why-card-icon"><ShieldCheck /></div><span>03 / Evidence for review</span><h3>Get the records in order.</h3><p>Veritas supports audit evidence packs. Agree any additional audit or diligence preparation separately.</p></Reveal>
      </div>
      <Reveal className="shell why-proof">
        <div><strong>16</strong><span>finance topics</span></div>
        <div><strong>01</strong><span>written engagement scope</span></div>
        <div><strong>Plan</strong><span>agreed milestones</span></div>
        <div><strong>₹0</strong><span>initial diagnostic</span></div>
      </Reveal>
      <Reveal className="shell why-close">
        <div><span>Start with a conversation</span><h2>Find the priority first.<br /><em>Agree what to do next.</em></h2></div>
        <a className="button button--light" href="#diagnostic-form">Request your diagnostic <ArrowUpRight /></a>
      </Reveal>
    </section>
  </>;
}
