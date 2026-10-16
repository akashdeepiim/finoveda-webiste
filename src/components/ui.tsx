import Link from "next/link";
import Icon from "./Icon";
import { S, fmtDate, shortDate, type Service } from "@/lib/content";
import type { LBlock } from "@/lib/library";
import type { Post } from "@/lib/posts";
import { areaById, NEWS_AREA } from "@/lib/library";

export const COST_LINE = "In our view it costs less and is easier to manage than an in-house accounts team.";
export const CONTROLS = ["Every user has a role; staff see only the clients on their team.", "Two-step sign-in for staff, and sign-offs by OTP or DSC.",
  "Maker, checker and partner approvals, with posting limits by level.", "Months lock when a partner signs the close; changes after that need a reasoned reopen.",
  "Every change is logged with who, when and why.", "Statements carry a label that says exactly what they are."];
export const PARTNER_NOTE = "A “partner” at FinoVeda is our most senior level of reviewing staff, not a partner of a CA firm. FinoVeda is a company and does not sign audit reports.";

export function Ticks({ list, icon = "check-circle" }: { list: string[]; icon?: string }) {
  return <ul className="ticks">{list.map((t, i) => <li key={i}><Icon name={icon} /><span>{t}</span></li>)}</ul>;
}

export function Badge({ b }: { b: string }) {
  const x = S.badges[b];
  return x ? <span className={`chip ${x.tone}`}>{x.label}</span> : null;
}

export function SvcCard({ s }: { s: Service }) {
  return (
    <Link className="svc" href={`/services/${s.id}`}>
      <h3>{s.name}</h3><p>{s.short}</p>
      <div className="sfoot"><Badge b={s.badge} /><Icon name="arrow-right" className="ic go" /></div>
    </Link>
  );
}

export function Faq({ qs }: { qs: [string, string][] }) {
  return <div className="faqs">{qs.map(([q, a], i) => <details className="faq" key={i}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}

/** Body blocks shared by the law library and the blog. Text is escaped by React. */
export function Blocks({ body, h = "h2" }: { body: LBlock[]; h?: "h2" | "h3" }) {
  const H = h;
  return <>{(body || []).map((b, i) => {
    if (!b || typeof b !== "object") return null;
    if (b.t === "h") return <H key={i}>{b.x}</H>;
    if (b.t === "ul") return <ul key={i}>{(b.items || []).map((x, j) => <li key={j}>{x}</li>)}</ul>;
    if (b.t === "note") return <p key={i} className="note">{b.x}</p>;
    if (b.t === "table") return (
      <div key={i} className="table-wrap" tabIndex={0} role="region" aria-label={b.cap || "Table"}>
        <table>{b.head?.length ? <thead><tr>{b.head.map((c, j) => <th key={j} scope="col">{c}</th>)}</tr></thead> : null}
          <tbody>{(b.rows || []).map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}>{c}</td>)}</tr>)}</tbody></table>
        {b.cap ? <p className="tcap">{b.cap}</p> : null}
      </div>);
    return <p key={i}>{b.x}</p>;
  })}</>;
}

export function PostCard({ p, lead }: { p: Post; lead?: boolean }) {
  return (
    <Link className={`postcard${lead ? " lead" : ""}`} href={`/blog/${p.slug}`}>
      <div className="meta">{p.tags.slice(0, 2).map(t => <span key={t} className="chip green">{t}</span>)}<time dateTime={p.date}>{fmtDate(p.date)}</time><span>{p.readMins} min read</span></div>
      <h3>{p.title}</h3><p>{p.dek}</p>
      <span className="more" aria-hidden="true">Read the article <Icon name="arrow-right" /></span>
    </Link>
  );
}

export function NewsRow({ n, compact }: { n: Post; compact?: boolean }) {
  const isCo = n.newsKind === "Company", la = NEWS_AREA[n.area], a = la ? areaById(la) : null;
  const src = n.source?.url && /^https:\/\//.test(n.source.url) ? n.source.url : "";
  return (
    <article className="newsrow" id={n.slug}>
      <time dateTime={n.date}>{shortDate(n.date)}</time>
      <div>
        <span className={`chip ${isCo ? "navy" : "line"}`}>{isCo ? "FinoVeda" : n.area || "News"}</span>
        <h3>{n.title}</h3>
        {!compact && <><p>{n.summary}</p>
          <p className="small src">{src ? <a href={src} target="_blank" rel="noopener noreferrer">Source: {n.source?.title || "link"} <Icon name="arrow-up-right" /></a> : null}
            {!isCo && a ? <>{src ? " · " : ""}<Link href={`/law-library/${a.id}`}>{a.name} in the law library</Link></> : null}</p></>}
      </div>
    </article>
  );
}

export function HcButton({ className = "btn btn-primary" }: { className?: string }) {
  return <Link className={className} href="/health-check">Free Health Check</Link>;
}
export function BookCallButton({ url, className = "btn btn-ghost" }: { url?: string; className?: string }) {
  return url && /^https:\/\//.test(url) ? <a className={className} href={url} target="_blank" rel="noopener noreferrer">Book a call</a> : <Link className={className} href="/contact/book-a-call">Book a call</Link>;
}

/** A handbook drawn as an object: spine colour from its series, title set on the cover. No photographs. */
const SERIES_TONE: Record<string, string> = { founder: "navy", practitioner: "ink", practice: "green", investor: "slate", money: "amber", young: "mint" };
export function BookCover({ b, size = "" }: { b: { title: string; series: string; series_name: string; volume: number | string }; size?: "" | "lg" | "sm" }) {
  return (
    <span className={`bk ${size} t-${SERIES_TONE[b.series] || "navy"}`} aria-hidden="true">
      <span className="bk-face"><em>{b.series_name}</em><b>{b.title}</b><small>Vol. {b.volume}</small><i className="bk-mark">FinoVeda</i></span>
    </span>
  );
}

/** Ruled-paper stack for a format pack. */
export function Sheets({ kit, size = "" }: { kit?: boolean; size?: string }) {
  return <span className={`sheets ${kit ? "kit" : ""} ${size}`} aria-hidden="true"><i /><i /><i /></span>;
}

export function LawDate({ asAt, updated }: { asAt: string; updated?: string }) {
  return <p className="lawdate"><Icon name="calendar-blank" /> Law stated as at {asAt}{updated ? `, page updated ${updated}` : ""}</p>;
}
