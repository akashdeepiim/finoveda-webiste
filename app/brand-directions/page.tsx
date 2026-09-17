import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { MarkConverge, MarkForward, MarkOrbit } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Logo directions", robots: { index: false, follow: false } };

const options = [
  {
    key: "A",
    name: "Forward ledger",
    line: "The clearest, most scalable direction.",
    description: "An F built from a ledger spine and a decisive forward arrow. It balances financial rigour with startup momentum and stays recognisable at favicon size.",
    traits: ["Direct", "Digital-first", "High recall"],
    Mark: MarkForward,
    className: "option-forward",
  },
  {
    key: "B",
    name: "Convergence",
    line: "The one-roof strategy, made visual.",
    description: "Multiple financial workstreams move through one system and leave as one clear outcome. Softer and more advisory, with a distinct network character.",
    traits: ["Connected", "Advisory", "Ownable"],
    Mark: MarkConverge,
    className: "option-converge",
  },
  {
    key: "C",
    name: "Orbit F",
    line: "A premium finance-office direction.",
    description: "A confident F sits inside an active orbit, signalling continuous visibility and a financial function that keeps moving around the company.",
    traits: ["Premium", "Assured", "Institutional"],
    Mark: MarkOrbit,
    className: "option-orbit",
  },
];

export default function BrandDirectionsPage() {
  return <>
    <section className="brand-intro"><div className="shell brand-intro-grid">
      <Reveal><span className="eyebrow">Finoveda identity study</span><h1>Three ways to make<br /><em>finance feel forward.</em></h1></Reveal>
      <Reveal delay={.08}><p>Each direction is an original, production-ready SVG concept designed to work as a favicon, app mark, social avatar and full wordmark. Option A is currently applied to the site for context.</p></Reveal>
    </div></section>
    <section className="brand-options"><div className="shell logo-option-grid">
      {options.map(({ key, name, line, description, traits, Mark, className }, index) => <Reveal className={`logo-option ${className}`} delay={index * .06} key={key}>
        <div className="option-top"><span>Option {key}</span>{key === "A" && <b>Applied preview</b>}</div>
        <div className="logo-stage"><div className="brand-lockup"><Mark /><strong>finoveda</strong></div><div className="favicon-preview"><small>16</small><Mark /><small>48</small><Mark /></div></div>
        <div className="option-copy"><div><span>{line}</span><h2>{name}</h2></div><p>{description}</p></div>
        <div className="option-traits">{traits.map((trait) => <span key={trait}><Check /> {trait}</span>)}</div>
      </Reveal>)}
    </div></section>
    <section className="brand-context"><div className="shell"><Reveal><span className="eyebrow eyebrow--light">Reversed application</span><h2>Built to hold its shape<br /><em>wherever it shows up.</em></h2></Reveal><div className="brand-context-options">{options.map(({key, Mark}) => <div key={key}><span>{key}</span><div><Mark /><strong>finoveda</strong></div><small>Finance, one step ahead.</small></div>)}</div></div></section>
    <section className="brand-choice"><div className="shell"><div><span>Recommended starting point</span><h2>Option A: Forward ledger</h2><p>It is the strongest bridge between modern startup energy and credible financial stewardship. Pick A, B or C and I’ll refine the chosen direction into the final brand kit.</p></div><a href="/contact" className="button button--dark">See it in the live site <ArrowUpRight /></a></div></section>
  </>;
}
