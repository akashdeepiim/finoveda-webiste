import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Crumbs, JsonLd } from "@/components/Page";
import { Blocks, HcButton, LawDate } from "@/components/ui";
import { AREAS, findTopic } from "@/lib/library";
import { abs, breadcrumbs, meta, ORG_ID, webpage } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return AREAS.flatMap(a => a.parts.flatMap(p => p.topics.map(t => ({ area: a.id, topic: t.id })))); }

export async function generateMetadata({ params }: { params: Promise<{ area: string; topic: string }> }): Promise<Metadata> {
  const { area, topic } = await params;
  const x = findTopic(area, topic);
  return x ? meta({ title: `${x.t.title} | ${x.a.name}`, description: x.t.dek, path: `/law-library/${x.a.id}/${x.t.id}`, type: "article" }) : {};
}

export default async function LawTopic({ params }: { params: Promise<{ area: string; topic: string }> }) {
  const { area, topic } = await params;
  const x = findTopic(area, topic);
  if (!x) notFound();
  const { a, p, t, prev, next, rel } = x;
  const path = `/law-library/${a.id}/${t.id}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Law library", path: "/law-library" }, { name: a.name, path: `/law-library/${a.id}` }, { name: t.title, path }];
  const facts = t.facts?.length ? <><h2 className="fch">Key facts</h2><dl>{t.facts.map(f => <div key={f.k}><dt>{f.k}</dt><dd>{f.v}</dd></div>)}</dl></> : null;
  return (
    <>
      <section className="wrap phead">
        <Crumbs items={crumbs} />
        <span className="label">{p.name}</span>
        <h1 className="h1p topic-h">{t.title}</h1>
        <p className="lead">{t.dek}</p>
        <LawDate asAt={a.lawAsAt} />
        <JsonLd data={[webpage({ path, name: t.title, description: t.dek, crumbs }), { "@type": "Article", "@id": abs(path) + "#article", headline: t.title, description: t.dek, about: a.name, inLanguage: "en-IN", author: { "@id": ORG_ID }, publisher: { "@id": ORG_ID }, mainEntityOfPage: abs(path), isAccessibleForFree: true }]} />
      </section>
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="article">
          <article className="prose">
            {facts ? <div className="factcard m-only">{facts}</div> : null}
            <Blocks body={t.body} />
            {t.sources?.length ? <><h2>Sources</h2><ul className="srcs">{t.sources.map((s, i) => <li key={i}>{s}</li>)}</ul></> : null}
            <p className="note">General information as at {a.lawAsAt}, not advice for your situation. FinoVeda is not a firm of Chartered Accountants.</p>
            <nav className="pager" aria-label="Topics">
              {prev ? <Link href={`/law-library/${a.id}/${prev.t.id}`} rel="prev"><small>Previous</small><b>{prev.t.title}</b></Link> : <span />}
              {next ? <Link href={`/law-library/${a.id}/${next.t.id}`} rel="next"><small>Next</small><b>{next.t.title}</b></Link> : <span />}
            </nav>
          </article>
          <aside className="aside">
            {facts ? <div className="factcard d-only">{facts}</div> : null}
            {rel.length ? <div className="asidecard"><h2 className="asideh">Related</h2><ul>{rel.map(r => <li key={r.t.id}><Link href={`/law-library/${a.id}/${r.t.id}`}>{r.t.title}</Link></li>)}</ul></div> : null}
            <div className="asidecard"><h2 className="asideh">{p.name}</h2><ul>{p.topics.map(o => <li key={o.id}><Link href={`/law-library/${a.id}/${o.id}`} aria-current={o.id === t.id ? "page" : undefined}>{o.title}</Link></li>)}</ul></div>
            <HcButton />
          </aside>
        </div>
      </section>
    </>
  );
}
