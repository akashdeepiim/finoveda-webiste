import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Crumbs, JsonLd } from "@/components/Page";
import { Sheets, Ticks } from "@/components/ui";
import { AddToCart } from "@/components/Cart";
import { FMT, fmBySku, inr, plural } from "@/lib/content";
import { fillUrl, gstShort, slugify } from "@/lib/store-view";
import { abs, meta, ORG_ID, webpage } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const dynamicParams = false;
export function generateStaticParams() { return FMT.products.map(p => ({ sku: p.sku })); }

export async function generateMetadata({ params }: { params: Promise<{ sku: string }> }): Promise<Metadata> {
  const p = fmBySku((await params).sku);
  return p ? meta({ title: `${p.name}: ${p.pack ? "format pack" : "format"} for ${p.area}`, description: p.sum, path: `/store/formats/${p.sku}` }) : {};
}

export default async function FormatPage({ params }: { params: Promise<{ sku: string }> }) {
  const p = fmBySku((await params).sku);
  if (!p) notFound();
  const st = await getSettings();
  const inside = String(p.inside || "").split(";").map(s => s.trim()).filter(Boolean);
  const u = fillUrl(st.formatsUrl, p);
  const path = `/store/formats/${p.sku}`;
  const crumbs = [{ name: "Home", path: "/" }, { name: "Formats", path: "/store/formats" }, { name: p.area, path: `/store/formats?area=${slugify(p.area)}` }, { name: p.name, path }];
  const kits = FMT.kits.filter(k => (k.inc || []).includes(p.sku));
  return (
    <>
      <section className="wrap phead" style={{ paddingBottom: 0 }}><Crumbs items={crumbs} /></section>
      <section className="wrap sec tight" style={{ paddingTop: 24 }}><div className="prod fm">
        <div className="prod-side"><Sheets size="lg" /><p className="small muted" style={{ textAlign: "center" }}>{p.area}<br />{plural(p.n, "format")}, Word and PDF</p></div>
        <div className="stack-lg">
          <div className="stack"><p className="small muted">{p.pack ? "Format pack" : "Single format"}, <span className="mono">{p.sku}</span></p><h1 className="h1p book-h">{p.name}</h1><p className="lead">{p.sum}</p></div>
          <div className="buybox">
            <div className="price"><b className="big num">{inr(p.price)}</b><span className="xs muted">{gstShort(st.gstin)}, download in Word and PDF</span></div>
            <div className="row"><AddToCart item={{ type: "fm", id: p.sku, name: p.name, price: p.price }} /></div>
          </div>
          {u ? <div className="fill inpage">
            <div className="fill-top"><div><h2 className="h3">Fill it online and download the finished document.</h2><p>Answer a short form, watch this format fill as you type, then pay and download it in Word and PDF.</p></div>
              <div className="vs"><div><small>The blank format</small><b>{inr(p.price)}</b><span>You edit it in Word</span></div><div><small>Filled online</small><b>from {inr(p.fill)}</b><span>Your details already in place</span></div></div></div>
            <ol className="fsteps"><li><b>Type your details</b><span>A short form in plain words</span></li><li><b>Check the preview</b><span>The document fills as you type</span></li><li><b>Pay</b><span>From {inr(p.fill)} for this format</span></li><li><b>Download</b><span>Word and PDF</span></li></ol>
            <div className="fill-foot"><a className="btn btn-mint" href={u} target="_blank" rel="noopener noreferrer">Fill online from {inr(p.fill)}</a><p className="xs">Fill online opens FinoVeda&rsquo;s formats app in a new tab: type your details, check the preview, pay there and download the finished document. Nobody at FinoVeda reviews the completed document.</p></div>
          </div> : null}
          <div><h2 className="h3" style={{ marginBottom: 16 }}>What is inside</h2><Ticks list={inside} icon="file-text" /></div>
          {kits.length ? <div><h2 className="h4" style={{ marginBottom: 10 }}>Also in</h2><div className="row">{kits.map(k => <Link key={k.sku} className="chip link" href={`/store/kits/${k.sku}`}>{k.name}</Link>)}</div></div> : null}
          <p className="xs muted">Formats are starting points to adapt to your facts. They are not legal advice. {plural(p.pages, "page")} in total.</p>
        </div>
      </div></section>
      <JsonLd data={[webpage({ path, name: p.name, description: p.sum, crumbs }), { "@type": "Product", "@id": abs(path) + "#product", name: p.name, description: p.sum, sku: p.sku, category: p.area, brand: { "@type": "Brand", name: "FinoVeda" }, image: abs("/assets/finoveda-share.png"),
        offers: { "@type": "Offer", price: p.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: abs(path), seller: { "@id": ORG_ID } } }]} />
    </>
  );
}
