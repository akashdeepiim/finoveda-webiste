import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import { BookCover, Sheets } from "@/components/ui";
import { StoreNotes, StoreTabs } from "@/components/StoreBits";
import { fmBySku, inr, kitBySku, plural } from "@/lib/content";
import { BOOKS, BUNDLES, PRO_SERIES, SERIES } from "@/lib/store-view";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "FinoVeda Handbooks: practical handbooks for founders, practitioners and practices, with the law stated to a date. Plus editable Word and PDF formats for the paperwork itself.";
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ series?: string }> }): Promise<Metadata> {
  const key = (await searchParams).series;
  const s = SERIES.find(x => x.key === key);
  return meta({ title: s ? `${s.name}: FinoVeda Handbooks` : "Store: handbooks and ready formats", description: s ? s.blurb : DESC, path: "/store", noindex: !!s });
}

export default async function Store({ searchParams }: { searchParams: Promise<{ series?: string }> }) {
  const st = await getSettings();
  const key = (await searchParams).series;
  const ser = SERIES.find(x => x.key === key);
  const list = ser ? BOOKS.filter(b => b.series === ser.key) : BOOKS;
  const feat = ["FV07-G8", "FV01-B6", "FV07-I10"].map(fmBySku).filter(Boolean);
  const kit = kitBySku("FVK-STARTUPFUNDRAISE");
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Store", path: "/store" }]} title="Handbooks and ready formats" path="/store" description={DESC} type="CollectionPage"
        lede="Practical handbooks with the law stated to a date, and editable formats in Word and PDF for the paperwork itself.">
        <StoreTabs cur="hb" />
      </PageHead>
      <section className="wrap">
        <nav className="pills" aria-label="Series">
          <Link className="pill" href="/store" aria-current={!ser ? "page" : undefined}>All series</Link>
          {SERIES.map(s => <Link key={s.key} className="pill" href={`/store?series=${s.key}`} aria-current={ser?.key === s.key ? "page" : undefined}>{s.name}</Link>)}
        </nav>
        {ser ? <p className="muted" style={{ maxWidth: "70ch", marginTop: 16 }}>{ser.blurb}</p> : null}
        {ser && PRO_SERIES.includes(ser.key) ? <p className="small muted" style={{ marginTop: 8 }}>Written for practising professionals. FinoVeda publishes these books; it does not sign audit reports and does not practise as Chartered Accountants.</p> : null}
        <p className="small muted" style={{ marginTop: 14 }}>Every handbook opens to a sample: its title page, full contents and the opening of chapter 1. Choose Look inside under any title.</p>
      </section>
      <section className="wrap sec tight"><h2 className="sr">{ser ? ser.name : "All handbooks"}</h2>
        <ul className="shelf">{list.map(b => (
          <li key={b.slug} className="book">
            <Link href={`/store/handbooks/${b.slug}`} className="bookl"><BookCover b={b} /><span className="bt"><small>{b.series_name}, Vol {b.volume}</small><b>{b.title}</b></span></Link>
            <div className="bmeta"><b className="num">{inr(b.price_offer)}</b><Link className="small" href={`/store/handbooks/${b.slug}/look-inside`}>Look inside</Link></div>
          </li>
        ))}</ul>
      </section>
      <section className="wrap sec tight">
        <h2 className="h3" style={{ marginBottom: 18 }}>Bundles</h2>
        <div className="auto">{BUNDLES.map(b => (
          <Link key={b.key} className="card kit" href={`/store/bundles/${b.key}`}><h3 className="h4">{b.name}</h3><p className="small muted">{plural(b.titles.length, "title")}</p>
            <p className="price"><b className="num">{inr(b.price)}</b> <span className="xs muted">{inr(b.sep)} if bought separately</span></p></Link>
        ))}</div>
      </section>
      <section className="wrap sec tight"><div className="fmband">
        <div className="stack"><h2 className="h3">Ready formats</h2><p className="muted">Editable formats in Word and PDF, sold as single formats, packs, kits and libraries.</p><Link className="textlink" href="/store/formats">Browse formats</Link></div>
        <ul className="fmlist">{feat.map(p => (
          <li key={p.sku} className="fmrow"><Sheets /><div><h3><Link href={`/store/formats/${p.sku}`}>{p.name}</Link></h3><p>{p.pack ? `Pack of ${plural(p.n, "format")}` : "1 format"}, {plural(p.pages, "page")}</p></div><b className="num">{inr(p.price)}</b></li>
        ))}{kit ? <li className="fmrow"><Sheets kit /><div><h3><Link href={`/store/kits/${kit.sku}`}>{kit.name}</Link></h3><p>Kit of {plural(kit.n, "format")}</p></div><b className="num">{inr(kit.price)}</b></li> : null}</ul>
      </div></section>
      <StoreNotes gstin={st.gstin} />
    </>
  );
}
