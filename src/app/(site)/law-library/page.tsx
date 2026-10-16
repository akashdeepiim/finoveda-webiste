import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import Icon from "@/components/Icon";
import { NewsRow } from "@/components/ui";
import { AREAS, START_HERE, findTopic, searchLibrary, topicCount, qTerms } from "@/lib/library";
import { getPosts } from "@/lib/posts";
import { meta } from "@/lib/seo";

const DESC = "The FinoVeda law library: reference pages on Indian business law in plain words, covering GST, income tax, company law, labour, FEMA, securities and more, each stated as at a date.";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ q?: string }> }): Promise<Metadata> {
  const q = String((await searchParams).q || "").trim();
  const m = meta({ title: "Law library: the law, in plain words", description: DESC, path: "/law-library", noindex: !!q });
  return m;
}

/** Highlights the search words in a snippet, escaping each piece through React. */
function Hl({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const re = new RegExp("(" + terms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "ig");
  return <>{text.split(re).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part)}</>;
}

export default async function Library({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = String((await searchParams).q || "").trim().slice(0, 120);
  const res = q ? searchLibrary(q) : [];
  const terms = qTerms(q);
  const start = START_HERE.map(([a, t]) => findTopic(a, t)).filter(Boolean) as NonNullable<ReturnType<typeof findTopic>>[];
  const recent = (await getPosts("news")).filter(n => n.newsKind !== "Company").slice(0, 4);
  const total = AREAS.reduce((s, a) => s + topicCount(a), 0);
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Law library", path: "/law-library" }]} title="The law, in plain words" path="/law-library" description={DESC} type="CollectionPage"
        label={`${AREAS.length} areas, ${total} topics`} lede="Reference pages on Indian business law: what the law says, who it applies to, and the thresholds, rates and dates that matter. Each area shows the date its law is stated as at.">
        <form className="search" role="search" action="/law-library" method="get">
          <Icon name="magnifying-glass" /><label className="sr" htmlFor="libQ">Search the law library</label>
          <input id="libQ" name="q" type="search" defaultValue={q} placeholder="Search: GST registration, gratuity, DIR-3 KYC, ECB" autoComplete="off" maxLength={120} />
          <button className="btn btn-primary btn-sm" type="submit">Search</button>
        </form>
      </PageHead>
      {q ? <section className="wrap sec tight" style={{ paddingTop: 0 }} aria-labelledby="res-h">
        <h2 className="h4" id="res-h" aria-live="polite">{res.length ? `${res.length} result${res.length > 1 ? "s" : ""} for “${q}”` : `No topics match “${q}”. Try a shorter word or an area below.`} <Link className="small" href="/law-library">Clear search</Link></h2>
        <div className="results">{res.map(r => (
          <Link key={r.a.id + r.t.id} className="result" href={`/law-library/${r.a.id}/${r.t.id}`}><b><Hl text={r.t.title} terms={terms} /></b><span className="small muted">{r.a.name} · {r.p.name}</span><span className="small"><Hl text={r.snip} terms={terms} /></span></Link>
        ))}</div>
      </section> : null}
      <section className="wrap sec tight" style={q ? undefined : { paddingTop: 0 }}>
        <h2 className="h3" style={{ marginBottom: 18 }}>Areas of law</h2>
        <ol className="lawidx">{AREAS.map(a => (
          <li key={a.id}><Link href={`/law-library/${a.id}`}><Icon name={a.icon} /><span className="nm"><b>{a.name}</b><small>{topicCount(a)} topics · {a.tagline || ""}</small></span><i className="ld" aria-hidden="true" /><span className="dt mono"><span className="sr">Law as at </span>{a.lawAsAt}</span></Link></li>
        ))}</ol>
      </section>
      <section className="wrap sec tight"><div className="grid2 gap-lg">
        <div><h2 className="h3" style={{ marginBottom: 16 }}>Start here</h2>
          <div className="results">{start.map(x => <Link key={x.t.id} className="result" href={`/law-library/${x.a.id}/${x.t.id}`}><b>{x.t.title}</b><span className="small muted">{x.a.name}</span></Link>)}</div></div>
        <div><div className="spread" style={{ marginBottom: 16 }}><h2 className="h3">Recently changed</h2><Link className="textlink" href="/news">All news</Link></div>
          <div>{recent.map(n => <NewsRow key={n.slug} n={n} compact />)}</div></div>
      </div></section>
      <section className="wrap sec tight"><div className="notice"><Icon name="info" /><div>These pages are general information stated as at the date shown for each area. They are not advice and do not cover every exception. Check the source and take advice before you act. <Link href="/legal/disclaimer">Disclaimer</Link></div></div></section>
    </>
  );
}
