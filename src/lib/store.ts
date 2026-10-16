import "server-only";
import { HB, FMT, plural } from "./content";

export type CartLine = { type: "hb" | "bundle" | "fm" | "kit"; id: string; name: string; price: number; kindLabel: string };

/** The cart carries only type and id; names and prices always come from the catalogue. */
export function priceItem(c: { type: string; id: string }): CartLine | null {
  if (!c) return null;
  if (c.type === "hb") { const b = HB.products.find((x: any) => x.slug === c.id); return b ? { type: "hb", id: c.id, name: b.title, price: Number(b.price_offer) || 0, kindLabel: "Handbook in PDF, HTML and web" } : null; }
  if (c.type === "bundle") { const b = HB.bundles.find((x: any) => x.key === c.id); return b ? { type: "bundle", id: c.id, name: b.name, price: Number(b.price) || 0, kindLabel: `Bundle of ${b.titles.length} handbooks` } : null; }
  if (c.type === "fm") { const p = FMT.products.find(x => x.sku === c.id); return p ? { type: "fm", id: c.id, name: p.name, price: Number(p.price) || 0, kindLabel: `${p.pack ? "Format pack" : "Format"}, ${plural(p.n, "format")} in Word and PDF` } : null; }
  if (c.type === "kit") { const k = FMT.kits.find(x => x.sku === c.id); return k ? { type: "kit", id: c.id, name: k.name, price: Number(k.price) || 0, kindLabel: `${k.type}, ${plural(k.n, "format")}` } : null; }
  return null;
}
export const priceCart = (items: { type: string; id: string }[]) => (Array.isArray(items) ? items.slice(0, 60) : []).map(priceItem).filter(Boolean) as CartLine[];
