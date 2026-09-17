import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { FinanceConsole } from "@/components/FinanceConsole";
import { ServiceGrid } from "@/components/ServiceGrid";
import { Journey } from "@/components/Journey";
import { Reveal } from "@/components/Reveal";
import { StartupFinanceFaq } from "@/components/StartupFinanceFaq";
import { InsightsPreview } from "@/components/InsightsPreview";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow" />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <Reveal><span className="eyebrow eyebrow--light"><i /> The finance room for ambitious Indian startups</span></Reveal>
            <Reveal delay={.06}><h1>Build the company.<br />We’ll keep finance <em>one move ahead.</em></h1></Reveal>
            <Reveal delay={.12}><p>A joined-up finance, compliance and CFO team—so every decision arrives with the numbers, risks and next move already visible.</p></Reveal>
            <Reveal className="hero-actions" delay={.18}>
              <Link className="button button--lime" href="/contact">Book a free diagnostic <ArrowUpRight size={18} /></Link>
              <Link className="button button--ghost" href="/services">Explore our work <ArrowDown size={17} /></Link>
            </Reveal>
            <Reveal className="hero-proof" delay={.24}>
              <span className="hero-proof-label">Operating model</span>
              <div><strong>16</strong><span>connected capabilities</span></div>
              <div><strong>D+7</strong><span>target monthly close</span></div>
              <div><strong>01</strong><span>named engagement lead</span></div>
            </Reveal>
          </div>
          <div className="hero-visual">
            <div className="hero-console-halo" />
            <FinanceConsole />
            <div className="hero-mini-card hero-mini-card--top"><span>Compliance pulse</span><strong>0 overdue</strong><small>12-month calendar</small></div>
            <div className="hero-mini-card hero-mini-card--side"><span>One source of truth</span><strong>Books → Board</strong></div>
          </div>
        </div>
        <div className="ticker" aria-label="Core service areas"><div>{["BOOKS", "TAX", "COMPLIANCE", "CFO", "ESOP", "FEMA", "FUNDRAISE", "IPO", "BOOKS", "TAX", "COMPLIANCE", "CFO", "ESOP", "FEMA", "FUNDRAISE", "IPO"].map((item, i) => <span key={`${item}-${i}`}>{item}<i>✦</i></span>)}</div></div>
      </section>

      <section className="section problem-section">
        <div className="shell split-heading">
          <Reveal><span className="eyebrow">The founder tax</span><h2>Your finance stack has six vendors.<br /><em>You are the integration layer.</em></h2></Reveal>
          <Reveal delay={.08}><p>Books, GST, payroll, ROC, audit and the board all use the same numbers. When nobody owns the joins, the founder spends midnight reconciling the people paid to reconcile.</p></Reveal>
        </div>
        <div className="shell integration-visual">
          <Reveal className="fragmented-stack">
            <span className="stack-label">The usual arrangement</span>
            <div className="network-map">
              <svg className="network-lines" viewBox="0 0 520 240" preserveAspectRatio="none" aria-hidden="true">
                <path d="M92 47C150 53 191 84 260 120" />
                <path d="M260 35V120" />
                <path d="M428 47C370 53 329 84 260 120" />
                <path d="M92 193C150 187 191 156 260 120" />
                <path d="M260 205V120" />
                <path d="M428 193C370 187 329 156 260 120" />
                <circle cx="260" cy="120" r="7" />
              </svg>
              <span className="vendor vendor-1">Accountant</span>
              <span className="vendor vendor-2">GST agent</span>
              <span className="vendor vendor-3">CS / ROC</span>
              <span className="vendor vendor-4">Payroll</span>
              <span className="vendor vendor-5">Auditor</span>
              <span className="vendor vendor-6">“A friend”</span>
              <div className="founder-core"><small>Founder</small><strong>Manual<br />integration</strong></div>
            </div>
            <div className="friction-strip"><span><b>6</b> handoffs</span><span><b>4×</b> repeated data</span><span><b>0</b> clear owner</span></div>
          </Reveal>
          <div className="integration-arrow"><ArrowRight /></div>
          <Reveal className="one-roof" delay={.1}>
            <span className="stack-label">The Finoveda system</span>
            <div className="system-core"><Sparkles /><strong>One finance room</strong><p>One lead · one calendar · one set of numbers</p></div>
            <div className="system-orbit"><span>Books</span><span>Tax</span><span>CS</span><span>CFO</span><span>FEMA</span><span>Audit</span></div>
          </Reveal>
        </div>
      </section>

      <section className="section services-preview">
        <div className="shell section-head">
          <Reveal><span className="eyebrow">Under one roof</span><h2>Everything the next stage<br /><em>will ask of you.</em></h2></Reveal>
          <Reveal delay={.08}><p>Sixteen connected capabilities, brought in at the right time—not sixteen disconnected retainers.</p><Link className="text-link" href="/services">Explore all capabilities <ArrowUpRight /></Link></Reveal>
        </div>
        <div className="shell"><ServiceGrid limit={8} /></div>
      </section>

      <section className="section principle-section">
        <div className="shell principle-grid">
          <Reveal className="principle-copy"><span className="eyebrow eyebrow--light">Not data entry. A finance function.</span><h2>Every close should answer:<br /><em>what do we do next?</em></h2><p>We turn transactions into a management view—P&L, cash, burn, runway, risks and a short point of view—then keep every filing tied to the same source of truth.</p><Link href="/services/virtual-cfo" className="button button--light">See the CFO office <ArrowUpRight /></Link></Reveal>
          <Reveal className="close-board" delay={.08}>
            <div className="close-board-head"><span>SEPTEMBER CLOSE</span><b>Day 07</b></div>
            <div className="close-score"><div><strong>94</strong><span>/100<br />finance health</span></div><i>Ready for review</i></div>
            <div className="close-list"><div><Check /><span>Bank, GST & TDS reconciled</span><b>18/18</b></div><div><Check /><span>Runway model refreshed</span><b>18.4 mo</b></div><div><Check /><span>Compliance calendar</span><b>0 overdue</b></div><div className="attention"><span>!</span><span>Decisions for founders</span><b>02</b></div></div>
          </Reveal>
        </div>
      </section>

      <section className="section journey-section">
        <div className="shell section-head">
          <Reveal><span className="eyebrow">The startup journey</span><h2>Price for the stage you’re entering.<br /><em>Build before it arrives.</em></h2></Reveal>
          <Reveal delay={.08}><p>A two-founder company does not need a smaller Series B finance function. It needs the right system for the next twelve months.</p></Reveal>
        </div>
        <div className="shell"><Journey compact /></div>
      </section>

      <section className="section commitments">
        <div className="shell">
          <Reveal className="commitment-intro"><span className="eyebrow">What changes on day one</span><h2>A rhythm—not a<br /><em>year-end scramble.</em></h2></Reveal>
          <div className="commitment-grid">
            <Reveal className="commitment-main"><span>01</span><h3>Close with meaning.</h3><p>Books closed and reconciled on a fixed working day, followed by a management pack that explains the movement.</p><strong>Monthly, without being asked</strong></Reveal>
            <Reveal className="commitment-card" delay={.05}><span>02</span><h3>See every due date.</h3><p>A live tracker shows what is done, due and at risk.</p></Reveal>
            <Reveal className="commitment-card lime" delay={.1}><span>03</span><h3>Know who owns it.</h3><p>One named lead. No forwarding chain. No explaining twice.</p></Reveal>
            <Reveal className="commitment-card coral" delay={.15}><span>04</span><h3>Move cleanly.</h3><p>A 30-day transition that costs about four hours of your time.</p></Reveal>
          </div>
        </div>
      </section>

      <InsightsPreview />

      <StartupFinanceFaq />

      <section className="section final-cta">
        <div className="shell final-cta-inner">
          <Reveal><span className="eyebrow">Start with clarity</span><h2>See what is clean.<br />See what is risky.<br /><em>Know what comes next.</em></h2></Reveal>
          <Reveal className="diagnostic-card" delay={.08}><span>Free finance diagnostic</span><p>We review your current books, filings, cap table and operating rhythm, then return with a practical priority map.</p><ul><li><Check /> No generic sales deck</li><li><Check /> No open-ended scope</li><li><Check /> No obligation to continue</li></ul><Link href="/contact" className="button button--dark">Book the diagnostic <ArrowUpRight /></Link></Reveal>
        </div>
      </section>
    </>
  );
}
