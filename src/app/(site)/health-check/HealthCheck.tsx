"use client";
import Link from "next/link";
import { useMemo, useRef, useState, useTransition } from "react";
import { QUICK, items as itemsFor, score, type Band } from "@/lib/hc-engine";
import { healthCheckAction } from "@/lib/forms";
import type { FormState } from "@/lib/forms-core";
import { ConsentBox, Field, FormError, PHONE_HELP } from "@/components/forms/bits";
import Turnstile from "@/components/forms/Turnstile";

const STEP_NAMES = ["Your business and books", "Compliance", "Performance, governance and funding", "Where to send your snapshot"];
const GAP_SVC: Record<string, [string, string]> = {
  "Books written up to date": ["books", "Bookkeeping & accounting"], "Bank reconciliation": ["books", "Bookkeeping & accounting"], "Accounting system": ["books", "Bookkeeping & accounting"],
  "GST returns": ["gst", "GST"], "TDS and TCS": ["dtax", "Direct tax"], "Income-tax returns": ["dtax", "Direct tax"], "ROC annual filings": ["cosec", "Company secretarial"], "Notices and demands": ["notices", "Notices and assessments"],
  "Revenue growth": ["vcfo", "Virtual CFO"], "Operating margin": ["vcfo", "Virtual CFO"], "Profit record": ["vcfo", "Virtual CFO"], "Liquidity": ["vcfo", "Virtual CFO"], "Leverage": ["vcfo", "Virtual CFO"],
  "Interest cover": ["vcfo", "Virtual CFO"], "Cash conversion": ["vcfo", "Virtual CFO"], "Runway": ["vcfo", "Virtual CFO"], "Key agreements in writing": ["deals", "Agreements and deals"], "Payment approvals": ["ia", "Internal audit"],
};
const COUNTRIES = ["India", "United Arab Emirates", "Saudi Arabia", "Other GCC country", "United Kingdom", "United States", "Singapore", "Other"];
const Chip = ({ b }: { b: Band | null | undefined }) => b ? <span className={`chip tone-${b.tone}`}>{b.word}</span> : <span className="chip line">Not applicable</span>;

export default function HealthCheck({ svcNames, bookingUrl }: { svcNames: Record<string, string>; bookingUrl: string }) {
  const [q, setQ] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const [st, setSt] = useState<FormState & { bands?: unknown }>({ ok: false });
  const [contact, setContact] = useState(false);
  const [pending, start] = useTransition();
  const top = useRef<HTMLDivElement>(null);
  /* answers stay in this page's memory only (nothing is stored in the browser, per the Cookie Policy); nothing is sent until the last step */
  const all = useMemo(() => itemsFor(q), [q]);
  const answered = all.filter(it => q[it.k]).length;
  const groupItems = (g: number) => QUICK[g].items.filter(it => !it.when || it.when(q));
  const groupDone = (g: number) => groupItems(g).every(it => q[it.k]);
  const go = (n: number) => { setStep(n); requestAnimationFrame(() => top.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })); };

  if (st.ok) {
    const sc = score(q);
    return (
      <div className="hc" ref={top}>
        <div className="stack-lg">
          <div className="formcard" role="status" tabIndex={-1}>
            <h2 className="h3" style={{ marginBottom: 6 }}>Your snapshot</h2>
            <p className="muted small" style={{ marginBottom: 18 }}>Three ratings from your answers. A FinoVeda manager reviews each check; your full report, with scores and fixes, comes with onboarding.</p>
            <div className="bands">
              <div className="bandrow"><div><b>Business health</b><small>Books, compliance, financial health and governance.</small></div><Chip b={sc.h.band} /></div>
              <div className="bandrow"><div><b>Equity readiness</b><small>How ready you look to an equity investor.</small></div><Chip b={sc.eri.scored ? sc.eri.band : null} /></div>
              <div className="bandrow"><div><b>Debt readiness</b><small>How ready you look to a lender.</small></div><Chip b={sc.dri.band} /></div>
            </div>
            {!sc.eri.scored ? <p className="small muted" style={{ marginTop: 12 }}>{sc.eri.note}</p> : sc.eri.flag ? <p className="small muted" style={{ marginTop: 12 }}>{sc.eri.flag}</p> : null}
          </div>
          {sc.h.gaps.length ? <div className="card"><h2 className="h4">Biggest gaps</h2><ul className="ticks" style={{ marginTop: 12 }}>{sc.h.gaps.map(g => { const s = GAP_SVC[g]; return <li key={g}><span className="gapdot" aria-hidden="true" /><span>{g}{s ? <>, <Link href={`/services/${s[0]}`}>{svcNames[s[0]] || s[1]}</Link></> : null}</span></li>; })}</ul></div> : null}
          <div className="notice good"><span aria-hidden="true">✓</span><div><b>Snapshot saved{st.ref ? `, reference ${st.ref}` : ""}.</b> {contact ? "We will email it to you, and a FinoVeda manager will contact you, usually within one working day." : "We will email it to you. We will not call unless you ask."}</div></div>
          <div className="row">{/^https:\/\//.test(bookingUrl) ? <a className="btn btn-primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a> : <Link className="btn btn-primary" href="/contact/book-a-call">Book a call</Link>}
            <Link className="btn btn-ghost" href="/services">See services</Link>
            <button type="button" className="btn btn-ghost" onClick={() => { setQ({}); setSt({ ok: false }); setContact(false); go(0); }}>Start again</button></div>
          <p className="xs muted">Indicative bands from your own answers. Not an audit, a valuation or a credit opinion, and no outcome is promised.</p>
        </div>
        <aside className="card snap"><h2 className="h4">Pillars at a glance</h2><div className="bands" style={{ marginTop: 10 }}>{sc.h.pillars.map(p => <div className="bandrow sm" key={p.name}><span className="small">{p.name}</span>{p.band ? <Chip b={p.band} /> : <span className="chip line">No answers</span>}</div>)}</div></aside>
      </div>
    );
  }

  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget), g = (k: string) => String(fd.get(k) || "");
    const payload = { name: g("name"), company: g("company"), email: g("email"), mobile: g("mobile"), country: g("country"), consent: fd.get("consent") === "on", contact: fd.get("contact") === "on", answers: q, bot: g("cf-turnstile-response") };
    setContact(payload.contact);
    start(async () => { const r = await healthCheckAction(payload); setSt(r); if (r.ok) { requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" })); } });
  };
  const e = st.fields || {}, v = st.values || {};
  return (
    <div className="hc" ref={top}>
      <div className="formcard">
        <div className="stepper" role="progressbar" aria-label="Health Check progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1}>{[0, 1, 2, 3].map(i => <span key={i} className={i <= step ? "on" : ""} />)}</div>
        <p className="small muted" style={{ marginBottom: 8 }}>Step {step + 1} of 4</p>
        {step < 3 ? <>
          <fieldset className="hcset"><legend className="h3">{STEP_NAMES[step]}</legend>
            {groupItems(step).map(it => (
              <div className="q" role="radiogroup" aria-labelledby={`ql-${it.k}`} key={it.k}>
                <span className="lbl" id={`ql-${it.k}`}>{it.label}</span>
                <div className="opts">{it.opts.map(([val, l]) => (
                  <label className="opt" key={val}><input type="radio" name={`hc-${it.k}`} value={val} checked={q[it.k] === val} onChange={() => setQ({ ...q, [it.k]: val })} /><span>{l}</span></label>
                ))}</div>
              </div>
            ))}
          </fieldset>
          <div className="row" style={{ marginTop: 22 }}>
            {step > 0 ? <button type="button" className="btn btn-ghost" onClick={() => go(step - 1)}>Back</button> : null}
            <button type="button" className="btn btn-primary" disabled={!groupDone(step)} onClick={() => go(step + 1)}>Continue</button>
            {!groupDone(step) ? <span className="small muted">Answer every question to continue.</span> : null}
          </div>
        </> : (
          <form className="form" onSubmit={submit} noValidate>
            <h2 className="h3">{STEP_NAMES[3]}</h2>
            <p className="muted">We show your ratings on the next screen and email the snapshot to you. A FinoVeda manager reviews every check.</p>
            <div className="fgrid">
              <Field id="name" label="Your name" req auto="name" value={v.name} err={e.name} />
              <Field id="company" label="Business name" req auto="organization" value={v.company} err={e.company} />
              <Field id="email" label="Email" type="email" req auto="email" value={v.email} err={e.email} />
              <Field id="mobile" label="Mobile" type="tel" req={contact} auto="tel" help={`${PHONE_HELP}. Needed only if you ask us to contact you.`} value={v.mobile} err={e.mobile} />
              <Field id="country" label="Country" type="select" req options={COUNTRIES} value={v.country || "India"} err={e.country} />
            </div>
            <ConsentBox purpose="and your answers to work out your score bands, show them to you and email you the snapshot" keep="If you do not become a client, we delete it 12 months after our last contact." err={e.consent} />
            <label className="check"><input type="checkbox" name="contact" checked={contact} onChange={ev => setContact(ev.target.checked)} /> <span>Also contact me by phone or email about becoming a client. <span className="optl">(optional)</span></span></label>
            <Turnstile reset={st} />
            <FormError st={st} />
            <div className="row"><button className="btn btn-ghost" type="button" onClick={() => go(2)}>Back</button><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Working it out…" : "See my ratings"}</button></div>
          </form>
        )}
      </div>
      <aside className="card snap"><h2 className="h4">What you get</h2>
        <div className="bands" style={{ marginTop: 10 }}>{["Business health", "Equity readiness", "Debt readiness"].map(t => <div className="bandrow sm" key={t}><span>{t}</span><span className="chip line">Band</span></div>)}</div>
        <p className="small muted" style={{ marginTop: 14 }}>{answered} of {all.length} answered. Bands run Healthy, Fair, Weak and Critical for health, and Ready, Nearly ready, Needs work and Not ready for funding.</p>
        <p className="xs muted" style={{ marginTop: 10 }}>Indicative only, from your own answers. Not an audit, a valuation or a credit opinion.</p>
      </aside>
    </div>
  );
}
