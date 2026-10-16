import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Crumbs, JsonLd } from "@/components/Page";
import Icon from "@/components/Icon";
import { Blocks, PostCard } from "@/components/ui";
import NewsletterBand from "@/components/NewsletterBand";
import { fmtDate } from "@/lib/content";
import { TAG_AREA, areaById } from "@/lib/library";
import { getPost, getPosts } from "@/lib/posts";
import { abs, meta, ORG_ID, webpage } from "@/lib/seo";

export const revalidate = 3600;
export async function generateStaticParams() { return (await getPosts("blog")).map(p => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await getPost("blog", (await params).slug);
  return p ? meta({ title: p.title, description: p.dek, path: `/blog/${p.slug}`, type: "article", published: p.date, modified: p.updatedAt?.slice(0, 10) || p.date, image: p.coverUrl || undefined }) : {};
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const p = await getPost("blog", slug);
  if (!p) notFound();
  const others = (await getPosts("blog")).filter(x => x.slug !== slug).slice(0, 2);
  const areas = [...new Set(p.tags.map(t => TAG_AREA[t]).filter(Boolean))].map(areaById).filter(Boolean) as NonNullable<ReturnType<typeof areaById>>[];
  const srcs = p.sources.filter(s => s && s.title);
  const path = `/blog/${p.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: p.title, path }];
  return (
    <>
      <section className="wrap phead narrow post-head">
        <Crumbs items={crumbs} />
        <div className="meta">{p.tags.map(t => <Link key={t} className="chip green" href={`/blog?tag=${encodeURIComponent(t)}`}>{t}</Link>)}<time dateTime={p.date}>{fmtDate(p.date)}</time><span>{p.readMins} min read</span><span>{p.author}</span></div>
        <h1 className="h1p post-h">{p.title}</h1>
        <p className="lead">{p.dek}</p>
        <JsonLd data={[webpage({ path, name: p.title, description: p.dek, crumbs }), { "@type": "BlogPosting", "@id": abs(path) + "#article", headline: p.title, description: p.dek, datePublished: p.date, dateModified: p.updatedAt?.slice(0, 10) || p.date,
          author: { "@type": "Organization", name: p.author || "FinoVeda Editorial", url: abs("/") }, publisher: { "@id": ORG_ID }, mainEntityOfPage: abs(path), keywords: p.tags.join(", "), inLanguage: "en-IN", ...(p.coverUrl ? { image: p.coverUrl } : { image: abs("/assets/finoveda-share.png") }) }]} />
      </section>
      {p.coverUrl ? <figure className="wrap narrow cover"><Image src={p.coverUrl} alt={p.coverAlt} width={1600} height={900} sizes="(max-width: 900px) 100vw, 880px" priority /></figure> : null}
      <section className="wrap narrow sec tight" style={{ paddingTop: 0 }}>
        <article className="prose post">
          <Blocks body={p.body} />
          {srcs.length ? <><h2>Sources</h2><ul className="srcs">{srcs.map((s, i) => <li key={i}>{s.url && /^https?:\/\//.test(s.url) ? <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> : s.title}</li>)}</ul></> : null}
          <p className="note">General information as at {fmtDate(p.date)}, not advice for your situation.</p>
          {areas.length ? <><h2>In the law library</h2><div className="auto">{areas.map(a => <Link key={a.id} className="area" href={`/law-library/${a.id}`}><Icon name={a.icon} /><span><b>{a.name}</b><small>Law as at {a.lawAsAt}</small></span></Link>)}</div></> : null}
        </article>
      </section>
      {others.length ? <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 18 }}>More from the blog</h2><div className="grid2">{others.map(x => <PostCard key={x.slug} p={x} />)}</div></section> : null}
      <NewsletterBand />
    </>
  );
}
