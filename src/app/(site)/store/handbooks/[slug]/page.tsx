import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Crumbs, JsonLd } from "@/components/Page";
import Icon from "@/components/Icon";
import { BookCover, Faq, Ticks } from "@/components/ui";
import { AddToCart } from "@/components/Cart";
import { inr } from "@/lib/content";
import { BOOKS, PRO_SERIES, gstShort } from "@/lib/store-view";
import { abs, meta, ORG_ID, webpage } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const dynamicParams = false;
export function generateStaticParams() { return BOOKS.map(b => ({ slug: b.slug })); }
const find = (slug: string) => BOOKS.find(b => b.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = find((await params).slug);
  return b ? meta({ title: `${b.title}: ${b.series_name}, Volume ${b.volume}`, description: b.meta || b.subtitle, path: `/store/handbooks/${b.slug}` }) : {};
}

export default async function Handbook({ params }: { params: Promise<{ slug: string }> }) {
  const b = find((await params).slug);
  if (!b) notFound();
  const st = await getSettings();
  const more = BOOKS.filter(x => x.series === b.series && x.slug !== b.slug).slice(0, 4);
  const path = `/store/handbooks/${b.slug}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Store", path: "/store" }, { name: b.series_name, path: `/store?series=${b.series}` }, { name: b.title, path }];
  return (
    <>
      <section className="wrap phead" style={{ paddingBottom: 0 }}><Crumbs items={crumbs} /></section>
      <section className="wrap sec tight" style={{ paddingTop: 24 }}><div className="prod">
        <div className="prod-side">
          <Link href={`${path}/look-inside`} className="coverlink"><span className="sr">Look inside {b.title}</span><BookCover b={b} size="lg" /></Link>
          <Link className="btn btn-ghost" href={`${path}/look-inside`}><Icon name="book-open" /> Look inside</Link>
          <p className="xs muted" style={{ textAlign: "center", maxWidth: "26em" }}>Title page, full contents and the opening of chapter 1, as they appear in the book.</p>
        </div>
        <div className="stack-lg">
          <div className="stack"><p className="small muted">{b.series_name}, Volume {b.volume}</p><h1 className="h1p book-h">{b.title}</h1><p className="lead">{b.subtitle}</p></div>
          <div className="buybox">
            <div className="price"><b className="big num">{inr(b.price_offer)}</b><span className="xs muted">{gstShort(st.gstin)}</span></div>
            <div className="row"><AddToCart item={{ type: "hb", id: b.slug, name: b.title, price: b.price_offer }} /><Link className="btn btn-ghost" href={`${path}/look-inside`}>Look inside</Link></div>
            <p className="facts"><span>{b.pages_est} pages</span><span>{b.chapter_count} chapters</span><span>{b.stated}</span></p>
            {b.formats?.length ? <ul className="fmt3">{b.formats.map(f => { const m = /^([^,:]+)[,:]\s*(.*)$/.exec(f); return <li key={f}>{m ? <><b>{m[1]}</b>{m[2].charAt(0).toUpperCase() + m[2].slice(1)}</> : f}</li>; })}</ul> : null}
          </div>
          {PRO_SERIES.includes(b.series) ? <div className="notice"><Icon name="info" /><div>Written for practising professionals. FinoVeda publishes this handbook; it does not sign audit reports and does not practise as Chartered Accountants.</div></div> : null}
          <div className="prose">{String(b.hook || "").split("\n").map((p, i) => <p key={i}>{p}</p>)}</div>
          <div className="grid2"><div className="card"><h2 className="h4">Who it is for</h2><p className="muted">{b.for}</p></div><div className="card flat"><h2 className="h4">Not for</h2><p className="muted">{b.not_for}</p></div></div>
          <div><h2 className="h3" style={{ marginBottom: 16 }}>What you will be able to do</h2><Ticks list={b.outcomes || []} /></div>
          <div><h2 className="h3" style={{ marginBottom: 16 }}>Inside</h2>
            <div className="tw"><table className="t"><tbody>{(b.inside || []).map(p => <tr key={p.part}><td>{p.part}</td><td className="r">{p.chapters} chapters</td></tr>)}
              {b.appendices ? <tr><td colSpan={2} className="muted">Appendices: {b.appendices}</td></tr> : null}</tbody></table></div>
            <p style={{ marginTop: 14 }}><Link className="textlink" href={`${path}/look-inside`}>Read the full contents and the opening of chapter 1</Link></p></div>
          {b.faqs?.length ? <div><h2 className="h3" style={{ marginBottom: 8 }}>Questions</h2><Faq qs={b.faqs.map(q => [q.q, q.a] as [string, string])} /></div> : null}
          <p className="xs muted">General guidance, not advice on any particular matter. Published by FinoVeda.</p>
        </div>
      </div></section>
      {more.length ? <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 22 }}>More in the {b.series_name}</h2>
        <ul className="shelf">{more.map(x => <li key={x.slug} className="book"><Link href={`/store/handbooks/${x.slug}`} className="bookl"><BookCover b={x} /><span className="bt"><b>{x.title}</b></span></Link><div className="bmeta"><b className="num">{inr(x.price_offer)}</b></div></li>)}</ul></section> : null}
      <JsonLd data={[webpage({ path, name: b.title, description: b.subtitle, crumbs }), {
        "@type": ["Book", "Product"], "@id": abs(path) + "#book", name: b.title, alternativeHeadline: b.subtitle, description: b.meta || b.subtitle, bookFormat: "https://schema.org/EBook", numberOfPages: b.pages_est, inLanguage: "en-IN",
        isPartOf: { "@type": "BookSeries", name: b.series_name }, publisher: { "@id": ORG_ID }, author: { "@id": ORG_ID }, image: abs("/assets/finoveda-share.png"), sku: b.slug, brand: { "@type": "Brand", name: "FinoVeda" },
        offers: { "@type": "Offer", price: b.price_offer, priceCurrency: "INR", availability: "https://schema.org/InStock", url: abs(path), seller: { "@id": ORG_ID } },
      }]} />
    </>
  );
}
