"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IC } from "@/components/icons-client";

type Svc = { id: string; name: string; short: string; badge: string; segs: string[] };
type Fam = { id: string; name: string; icon: string; svg: string; blurb: string; services: Svc[] };
const I = ({ n, c = "ic" }: { n: string; c?: string }) => <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: (IC[n] || "").replace('class="ic"', `class="${c}"`) }} />;

/** Every service is in the HTML; the pills only narrow what is shown. */
export default function ServiceFilter({ segments, fams, badges }: { segments: { id: string; name: string; blurb: string; slug: string }[]; fams: Fam[]; badges: Record<string, { label: string; tone: string }> }) {
  const [seg, setSeg] = useState("all");
  const [fam, setFam] = useState("all");
  useEffect(() => { const h = location.hash.slice(1); if (fams.some(f => f.id === h)) setFam(h); }, [fams]);
  const segObj = segments.find(s => s.id === seg) || segments[0];
  const shown = fams.map(f => ({ ...f, services: f.services.filter(s => (seg === "all" || s.segs.includes(seg)) && (fam === "all" || f.id === fam)) })).filter(f => f.services.length);
  const n = shown.reduce((a, f) => a + f.services.length, 0);
  return (
    <div className="svcfilter">
      <div className="pills" role="group" aria-label="Client type">{segments.map(s => <button key={s.id} type="button" className="pill" aria-pressed={seg === s.id} onClick={() => setSeg(s.id)}>{s.name}</button>)}</div>
      <p className="muted small segblurb">{segObj?.blurb}{segObj?.slug ? <> <Link href={`/services/for/${segObj.slug}`}>Services for {segObj.name.toLowerCase()}</Link></> : null}</p>
      <div className="pills" role="group" aria-label="Service family">
        <button type="button" className="pill" aria-pressed={fam === "all"} onClick={() => setFam("all")}>All families</button>
        {fams.map(f => <button key={f.id} type="button" className="pill" aria-pressed={fam === f.id} onClick={() => setFam(f.id)}>{f.name}</button>)}
      </div>
      <p className="sr" aria-live="polite">{n} services shown</p>
      {shown.length ? shown.map(f => (
        <section key={f.id} id={f.id} className="famblock" aria-labelledby={`fh-${f.id}`}>
          <div className="famhead"><span className="ib" dangerouslySetInnerHTML={{ __html: f.svg }} /><div><h2 id={`fh-${f.id}`}>{f.name}</h2><p className="muted small">{f.blurb}</p></div></div>
          <div className="svcgrid">{f.services.map(s => (
            <Link key={s.id} className="svc" href={`/services/${s.id}`}><h3>{s.name}</h3><p>{s.short}</p>
              <div className="sfoot">{badges[s.badge] ? <span className={`chip ${badges[s.badge].tone}`}>{badges[s.badge].label}</span> : null}<I n="arrow-right" c="ic go" /></div></Link>
          ))}</div>
        </section>
      )) : <div className="empty"><h3>No services match both filters</h3><p>Choose “All families” or another client type.</p></div>}
    </div>
  );
}
