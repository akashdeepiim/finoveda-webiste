import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import { LawDate, PostCard } from "@/components/ui";
import { FMT, SERVICES } from "@/lib/content";
import { AREAS, TAG_AREA, areaById, topicCount } from "@/lib/library";
import { getPosts } from "@/lib/posts";
import { meta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return AREAS.map(a => ({ area: a.id })); }

export async function generateMetadata({ params }: { params: Promise<{ area: string }> }): Promise<Metadata> {
  const a = areaById((await params).area);
  return a ? meta({ title: `${a.name} law library`, description: `${a.intro} Stated as at ${a.lawAsAt}.`.slice(0, 300), path: `/law-library/${a.id}` }) : {};
}

const areaSlug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default async function LawArea({ params }: { params: Promise<{ area: string }> }) {
  const a = areaById((await params).area);
  if (!a) notFound();
  const path = `/law-library/${a.id}`;
  const svcs = SERVICES.filter(s => s.areas.includes(a.id));
  const fmCount = FMT.products.filter(p => p.area === a.formats).length;
  const posts = (await getPosts("blog")).filter(p => p.tags.some(t => TAG_AREA[t] === a.id)).slice(0, 2);
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Law library", path: "/law-library" }, { name: a.name, path }]} title={a.name} lede={a.intro} path={path} description={a.intro} type="CollectionPage"
        label={`${topicCount(a)} topics`}>
        <LawDate asAt={a.lawAsAt} updated={a.updated} />
      </PageHead>
      {a.glance?.length ? <section className="wrap"><h2 className="sr">At a glance</h2><dl className="glance">{a.glance.slice(0, 4).map(g => <div key={g.k}><dt>{g.k}</dt><dd>{g.v}</dd></div>)}</dl></section> : null}
      <section className="wrap sec tight"><div className="stack-lg">{a.parts.map(p => (
        <section key={p.id} aria-labelledby={`p-${p.id}`}>
          <h2 className="h3" id={`p-${p.id}`}>{p.name}</h2>{p.summary ? <p className="muted" style={{ margin: "6px 0 18px", maxWidth: "60em" }}>{p.summary}</p> : null}
          <div className="auto">{p.topics.map(t => <Link key={t.id} className="card topic" href={`${path}/${t.id}`}><h3 className="h4">{t.title}</h3><p className="small muted">{t.dek}</p></Link>)}</div>
        </section>
      ))}</div></section>
      {posts.length ? <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 18 }}>From the blog</h2><div className="grid2">{posts.map(p => <PostCard key={p.slug} p={p} />)}</div></section> : null}
      <section className="wrap sec tight"><div className="grid2">
        <div className="card"><h2 className="h4">Services that draw on this area</h2>
          <div className="row" style={{ margin: "14px 0 18px" }}>{svcs.length ? svcs.map(s => <Link key={s.id} className="chip link" href={`/services/${s.id}`}>{s.name}</Link>) : <span className="small muted">See all services.</span>}</div>
          <Link className="btn btn-ghost btn-sm" href="/services">All services</Link></div>
        <div className="card tinted"><h2 className="h4">Ready formats for {a.name}</h2><p className="muted" style={{ margin: "8px 0 16px" }}>Editable Word and PDF formats, sold as single formats, packs, kits and libraries.</p>
          <Link className="btn btn-ghost btn-sm" href={`/store/formats?area=${areaSlug(a.formats)}`}>Browse {fmCount ? `${fmCount} ` : ""}products</Link></div>
      </div></section>
    </>
  );
}
