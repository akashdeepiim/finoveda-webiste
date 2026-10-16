import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import { BookCover } from "@/components/ui";
import { AddToCart } from "@/components/Cart";
import { inr } from "@/lib/content";
import { BOOKS } from "@/lib/store-view";
import { hasSample, sampleHTML } from "@/lib/sample";
import { meta } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() { return BOOKS.filter(b => hasSample(b.slug)).map(b => ({ slug: b.slug })); }
const find = (slug: string) => BOOKS.find(b => b.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = find((await params).slug);
  return b ? meta({ title: `Look inside ${b.title}`, description: `The title page, full contents and the opening of chapter 1 of ${b.title}, ${b.series_name} Volume ${b.volume}.`, path: `/store/handbooks/${b.slug}/look-inside` }) : {};
}

export default async function LookInside({ params }: { params: Promise<{ slug: string }> }) {
  const b = find((await params).slug);
  const s = b ? sampleHTML(b.slug, b) : null;
  if (!b || !s) notFound();
  const path = `/store/handbooks/${b.slug}`;
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Store", path: "/store" }, { name: b.title, path }, { name: "Look inside", path: `${path}/look-inside` }]}
        title={`Look inside ${b.title}`} path={`${path}/look-inside`} description={b.subtitle} lede="The title page, the full contents and the opening of chapter 1, as they appear in the book.">
        <div className="row"><AddToCart item={{ type: "hb", id: b.slug, name: b.title, price: b.price_offer }} label={`Add to cart, ${inr(b.price_offer)}`} /><Link className="btn btn-ghost" href={path}>Full details</Link></div>
      </PageHead>
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="sample">
          <div className="spage title-page"><BookCover b={b} size="lg" /><div><p className="k">{b.series_name}, Volume {b.volume}</p><h2>{b.title}</h2><p className="sub">{b.subtitle}</p><p className="small muted">{b.stated}. Published by FinoVeda.</p></div></div>
          <div className="spage"><h2 className="sh">Contents</h2><div dangerouslySetInnerHTML={{ __html: s.toc }} /></div>
          <div className="spage text" dangerouslySetInnerHTML={{ __html: s.body }} />
        </div>
        <div className="row" style={{ justifyContent: "center", marginTop: 30 }}><AddToCart item={{ type: "hb", id: b.slug, name: b.title, price: b.price_offer }} label={`Add to cart, ${inr(b.price_offer)}`} /><Link className="btn btn-ghost" href="/store">Back to the store</Link></div>
      </section>
    </>
  );
}
