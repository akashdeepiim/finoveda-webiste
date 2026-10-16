import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import { BookCover } from "@/components/ui";
import { AddToCart } from "@/components/Cart";
import { inr } from "@/lib/content";
import { BOOKS, BUNDLES, gstShort } from "@/lib/store-view";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const dynamicParams = false;
export function generateStaticParams() { return BUNDLES.map(b => ({ key: b.key })); }

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const key = (await params).key;
  const bd = BUNDLES.find(b => b.key === key);
  return bd ? meta({ title: `${bd.name}: handbook bundle`, description: bd.blurb || `${bd.titles.length} FinoVeda handbooks in one purchase.`, path: `/store/bundles/${bd.key}` }) : {};
}

export default async function Bundle({ params }: { params: Promise<{ key: string }> }) {
  const key = (await params).key;
  const bd = BUNDLES.find(b => b.key === key);
  if (!bd) notFound();
  const st = await getSettings();
  const titles = bd.titles.map(s => BOOKS.find(b => b.slug === s)).filter(Boolean) as typeof BOOKS;
  const path = `/store/bundles/${bd.key}`;
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Store", path: "/store" }, { name: bd.name, path }]} title={bd.name} path={path} description={bd.blurb || ""} lede={bd.blurb || `${titles.length} handbooks in one purchase.`}>
        <div className="buybox narrowbox">
          <div className="price"><b className="big num">{inr(bd.price)}</b><span className="xs muted">{gstShort(st.gstin)}</span></div>
          <p className="small muted">{inr(bd.sep)} if bought separately.</p>
          <div className="row"><AddToCart item={{ type: "bundle", id: bd.key, name: bd.name, price: bd.price }} /></div>
        </div>
      </PageHead>
      <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 20 }}>In this bundle</h2>
        <ul className="shelf">{titles.map(x => <li key={x.slug} className="book"><Link href={`/store/handbooks/${x.slug}`} className="bookl"><BookCover b={x} /><span className="bt"><small>{x.series_name}, Vol {x.volume}</small><b>{x.title}</b></span></Link></li>)}</ul>
      </section>
    </>
  );
}
