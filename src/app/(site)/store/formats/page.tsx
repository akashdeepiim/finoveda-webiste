import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import Icon from "@/components/Icon";
import { Sheets } from "@/components/ui";
import { AddToCart } from "@/components/Cart";
import { StoreNotes, StoreTabs } from "@/components/StoreBits";
import FillDemo from "@/components/FillDemo";
import { FMT, fmBySku, inr, plural } from "@/lib/content";
import { FM_AREAS, areaBySlug, fillUrl, gstNote, slugify } from "@/lib/store-view";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "Ready formats from FinoVeda: editable Word and print-ready PDF formats for company secretarial, agreements, HR, tax and more, as single formats, packs, kits and libraries.";
const PER = 30;
type SP = { area?: string; q?: string; type?: string; page?: string };

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const sp = await searchParams; const area = areaBySlug(String(sp.area || ""));
  const filtered = !!(sp.q || sp.type || (sp.page && sp.page !== "1"));
  return meta({ title: area ? `${area} formats` : "Ready formats in Word and PDF", description: area ? `Editable Word and PDF formats for ${area}, from FinoVeda.` : DESC, path: area ? `/store/formats?area=${slugify(area)}` : "/store/formats", noindex: filtered });
}

export default async function Formats({ searchParams }: { searchParams: Promise<SP> }) {
  const st = await getSettings();
  const sp = await searchParams;
  const ar = areaBySlug(String(sp.area || "")), ty = ["pack", "single"].includes(String(sp.type)) ? String(sp.type) : "all";
  const q = String(sp.q || "").trim().slice(0, 80).toLowerCase();
  let list = FMT.products.filter(p => (!ar || p.area === ar) && (ty === "all" || (ty === "pack" ? p.pack : !p.pack)));
  if (q) list = list.filter(p => (p.name + " " + p.sum + " " + p.inside).toLowerCase().includes(q));
  const pages = Math.max(1, Math.ceil(list.length / PER)), page = Math.min(pages, Math.max(1, parseInt(String(sp.page || "1"), 10) || 1));
  const shown = list.slice((page - 1) * PER, page * PER);
  const kits = FMT.kits.filter(k => k.type === "Kit"), libs = FMT.kits.filter(k => k.type === "Library");
  const L = ar ? libs.find(l => l.name.includes(ar)) : libs.find(l => l.sku === "FVL-ALL");
  const href = (o: Partial<SP>) => { const u = new URLSearchParams(); const v = { area: ar ? slugify(ar) : "", q, type: ty === "all" ? "" : ty, page: "", ...o }; Object.entries(v).forEach(([k, x]) => { if (x && !(k === "page" && x === "1")) u.set(k, String(x)); }); const s = u.toString(); return "/store/formats" + (s ? "?" + s : ""); };
  const demo = fmBySku("FV07-G8");
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Store", path: "/store" }, { name: "Formats", path: "/store/formats" }]} title={ar ? `${ar} formats` : "Ready formats in Word and PDF"} path="/store/formats" description={DESC} type="CollectionPage"
        lede="Editable formats in Word and print-ready PDF for the paperwork itself, sold as single formats, packs, kits and libraries.">
        <StoreTabs cur="fm" />
      </PageHead>
      <section className="wrap">
        <form className="fmfilter" action="/store/formats" method="get" role="search">
          <div className="field"><label htmlFor="fmArea">Practice area</label>
            <select className="inp" id="fmArea" name="area" defaultValue={ar ? slugify(ar) : ""}><option value="">All practice areas</option>{FM_AREAS.map(a => <option key={a} value={slugify(a)}>{a}</option>)}</select></div>
          <div className="field"><label htmlFor="fmType">Type</label>
            <select className="inp" id="fmType" name="type" defaultValue={ty === "all" ? "" : ty}><option value="">Packs and single formats</option><option value="pack">Packs</option><option value="single">Single formats</option></select></div>
          <div className="field grow"><label htmlFor="fmQ">Search formats</label><input className="inp" id="fmQ" name="q" type="search" defaultValue={q} placeholder="Board resolution, lease, gratuity" autoComplete="off" maxLength={80} /></div>
          <button className="btn btn-primary" type="submit"><Icon name="magnifying-glass" /> Show formats</button>
        </form>
      </section>
      {!ar && !q && demo ? <section className="wrap sec tight" style={{ paddingBottom: 0 }}><FillDemo name={demo.name} pages={demo.pages} price={demo.price} fill={demo.fill} url={fillUrl(st.formatsUrl, demo)} /></section> : null}
      <section className="wrap sec tight">
        {L ? <div className="kit lib card"><div><h2 className="h4">{L.name}</h2><p className="small muted">{Number(L.n).toLocaleString("en-IN")} formats in Word and PDF. {L.sum || ""}</p></div>
          <div className="libbuy"><b className="num price">{inr(L.price)}</b><AddToCart item={{ type: "kit", id: L.sku, name: L.name, price: L.price }} className="btn btn-primary btn-sm" /><Link className="btn btn-ghost btn-sm" href={`/store/kits/${L.sku}`}>Details</Link></div></div> : null}
        {!ar && !q ? <><h2 className="h3" style={{ margin: "34px 0 18px" }}>Kits across practice areas</h2>
          <div className="auto">{kits.map(k => (
            <div key={k.sku} className="card kit"><h3 className="h4"><Link href={`/store/kits/${k.sku}`}>{k.name}</Link></h3><p className="small muted">{k.sum}</p>
              <p className="price"><b className="num">{inr(k.price)}</b> <span className="xs muted">{plural(k.n, "format")}{k.sep ? `, ${inr(k.sep)} if bought separately` : ""}</span></p>
              <div className="row"><AddToCart item={{ type: "kit", id: k.sku, name: k.name, price: k.price }} className="btn btn-primary btn-sm" /><Link className="btn btn-ghost btn-sm" href={`/store/kits/${k.sku}`}>Details</Link></div></div>
          ))}</div></> : null}
        <div className="spread" style={{ margin: "38px 0 12px" }}><h2 className="h3">{ar || "Packs and single formats"}</h2>
          <nav className="pills" aria-label="Product type">{[["all", "All"], ["pack", "Packs"], ["single", "Single formats"]].map(([v, l]) => <Link key={v} className="pill" href={href({ type: v === "all" ? "" : v })} aria-current={ty === v ? "page" : undefined}>{l}</Link>)}</nav></div>
        <p className="small muted" style={{ marginBottom: 14 }}>{plural(list.length, "product")}{q ? ` matching “${q}”` : ""}. {gstNote(st.gstin)} Every format comes in editable Word and print-ready PDF.</p>
        {shown.length ? <ul className="fmlist">{shown.map(p => { const u = fillUrl(st.formatsUrl, p); return (
          <li key={p.sku} className="fmrow acts"><Sheets /><div><h3><Link href={`/store/formats/${p.sku}`}>{p.name}</Link></h3><p>{p.area}, {plural(p.n, "format")}, {plural(p.pages, "page")}</p></div>
            <div className="buy"><b className="num">{inr(p.price)}</b>{u ? <a className="small" href={u} target="_blank" rel="noopener noreferrer" aria-label={`Fill ${p.name} online from ${inr(p.fill)}, opens in a new tab`}>Fill online from {inr(p.fill)}</a> : null}</div>
            <div className="row"><AddToCart item={{ type: "fm", id: p.sku, name: p.name, price: p.price }} className="btn btn-primary btn-sm" /><Link className="btn btn-ghost btn-sm" href={`/store/formats/${p.sku}`} aria-label={`Details of ${p.name}`}>Details</Link></div></li>); })}</ul>
          : <div className="empty"><h3>No formats match</h3><p>Try another word or practice area.</p></div>}
        {pages > 1 ? <nav className="pagination" aria-label="Pages">
          {page > 1 ? <Link className="btn btn-ghost btn-sm" href={href({ page: String(page - 1) })} rel="prev">Previous</Link> : <span />}
          <span className="small muted">Page {page} of {pages}</span>
          {page < pages ? <Link className="btn btn-ghost btn-sm" href={href({ page: String(page + 1) })} rel="next">Next</Link> : <span />}
        </nav> : null}
      </section>
      <StoreNotes gstin={st.gstin} />
    </>
  );
}
