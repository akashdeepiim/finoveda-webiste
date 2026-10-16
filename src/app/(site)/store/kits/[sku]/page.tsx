import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import { Sheets } from "@/components/ui";
import { AddToCart } from "@/components/Cart";
import { FMT, fmBySku, inr, kitBySku, plural } from "@/lib/content";
import { fillUrl, gstShort } from "@/lib/store-view";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

export const dynamicParams = false;
export function generateStaticParams() { return FMT.kits.map(k => ({ sku: k.sku })); }

export async function generateMetadata({ params }: { params: Promise<{ sku: string }> }): Promise<Metadata> {
  const k = kitBySku((await params).sku);
  return k ? meta({ title: `${k.name}: ${k.type.toLowerCase()} of ${k.n} formats`, description: k.sum || `${k.n} FinoVeda formats in Word and PDF.`, path: `/store/kits/${k.sku}` }) : {};
}

export default async function Kit({ params }: { params: Promise<{ sku: string }> }) {
  const k = kitBySku((await params).sku);
  if (!k) notFound();
  const st = await getSettings();
  const packs = ((k.inc || []) as string[]).map(fmBySku).filter(Boolean) as NonNullable<ReturnType<typeof fmBySku>>[];
  const path = `/store/kits/${k.sku}`;
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Formats", path: "/store/formats" }, { name: k.name, path }]} title={k.name} path={path} description={k.sum || ""} lede={k.sum} label={k.type}>
        <div className="buybox narrowbox">
          <div className="price"><b className="big num">{inr(k.price)}</b><span className="xs muted">{gstShort(st.gstin)}, {plural(k.n, "format")}</span></div>
          {k.sep ? <p className="small muted">{inr(k.sep)} if bought separately.</p> : null}
          <div className="row"><AddToCart item={{ type: "kit", id: k.sku, name: k.name, price: k.price }} /></div>
        </div>
      </PageHead>
      {packs.length ? <section className="wrap sec tight"><h2 className="h3" style={{ marginBottom: 16 }}>Packs in this {k.type.toLowerCase()}</h2>
        <ul className="fmlist">{packs.map(p => { const u = fillUrl(st.formatsUrl, p); return (
          <li key={p.sku} className="fmrow acts"><Sheets /><div><h3><Link href={`/store/formats/${p.sku}`}>{p.name}</Link></h3><p>{p.area}, {plural(p.n, "format")}</p></div>
            <div className="buy"><span className="small muted">{inr(p.price)} on its own</span>{u ? <a className="small" href={u} target="_blank" rel="noopener noreferrer">Fill online from {inr(p.fill)}</a> : null}</div>
            <div className="row"><Link className="btn btn-ghost btn-sm" href={`/store/formats/${p.sku}`} aria-label={`Details of ${p.name}`}>Details</Link></div></li>); })}</ul>
      </section> : null}
    </>
  );
}
