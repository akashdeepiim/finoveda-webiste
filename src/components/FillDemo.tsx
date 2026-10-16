"use client";
import { useState } from "react";

const inr = (n: number) => "₹" + Number(n || 0).toLocaleString("en-IN");

/** Fill online, shown as the paid service it is: the form on the left fills the document on the right. Sample details only. */
export default function FillDemo({ name, pages, price, fill, url }: { name: string; pages: number; price: number; fill: number; url: string }) {
  const [v, setV] = useState({ a: "", b: "", d: "", t: "three", p: "" });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setV({ ...v, [k]: e.target.value });
  const M = ({ k, ph }: { k: keyof typeof v; ph: string }) => <mark className={v[k] ? "" : "blank"}>{v[k] || ph}</mark>;
  return (
    <div className="fill">
      <div className="fill-top">
        <div><h2 className="h3">Fill online. Download the finished document.</h2><p>Skip the editing. Answer a short form, watch the document fill as you type, then pay and download it in Word and PDF.</p></div>
        <div className="vs"><div><small>The blank format</small><b>{inr(price)}</b><span>You edit it in Word</span></div><div><small>Filled online</small><b>from {inr(fill)}</b><span>Your details already in place</span></div></div>
      </div>
      <div className="demo">
        <form className="demo-form" autoComplete="off" onSubmit={e => e.preventDefault()}>
          <div className="ui-h"><span>{name}</span><span className="stag">Try it</span></div>
          <div className="field"><label htmlFor="d-a">Disclosing party</label><input className="inp" id="d-a" maxLength={60} value={v.a} onChange={set("a")} /></div>
          <div className="field"><label htmlFor="d-b">Receiving party</label><input className="inp" id="d-b" maxLength={60} value={v.b} onChange={set("b")} /></div>
          <div className="f2">
            <div className="field"><label htmlFor="d-d">Effective date</label><input className="inp" id="d-d" maxLength={24} value={v.d} onChange={set("d")} /></div>
            <div className="field"><label htmlFor="d-t">Term</label><select className="inp" id="d-t" value={v.t} onChange={set("t")}><option value="two">2 years</option><option value="three">3 years</option><option value="five">5 years</option></select></div>
          </div>
          <div className="field"><label htmlFor="d-p">Purpose</label><input className="inp" id="d-p" maxLength={80} value={v.p} onChange={set("p")} /></div>
        </form>
        <div className="demo-doc" aria-live="off">
          <p className="dt">NON-DISCLOSURE AGREEMENT</p>
          <p>This Agreement is made on <M k="d" ph="date" /> between <M k="a" ph="disclosing party" /> (the Disclosing Party) and <M k="b" ph="receiving party" /> (the Receiving Party).</p>
          <p>The parties wish to share confidential information for <M k="p" ph="purpose" />. The obligations in this Agreement continue for <mark>{v.t}</mark> years from the date above.</p>
          <i className="sk w9" /><i className="sk w8" /><i className="sk w9" /><i className="sk w6" /><i className="sk w8" /><i className="sk w4" />
          <p className="pgn"><span>Illustration, shortened</span><span>Page 1 of {pages}</span></p>
        </div>
      </div>
      <ol className="fsteps"><li><b>Type your details</b><span>A short form in plain words</span></li><li><b>Check the preview</b><span>The document fills as you type</span></li><li><b>Pay</b><span>From {inr(fill)} for this format</span></li><li><b>Download</b><span>Word and PDF</span></li></ol>
      <div className="fill-foot">{url ? <a className="btn btn-mint" href={url} target="_blank" rel="noopener noreferrer">Fill online from {inr(fill)}</a> : null}
        <p className="xs">A demonstration with sample details. Fill online opens FinoVeda&rsquo;s formats app in a new tab: type your details, check the preview, pay there and download the finished document. Nobody at FinoVeda reviews the completed document.</p></div>
    </div>
  );
}
