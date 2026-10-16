import "server-only";
import site from "@content/site.json";
import services from "@content/services.json";
import library from "@content/library.json";
import handbooks from "@content/handbooks.json";
import formats from "@content/formats.json";
import blogSeed from "@content/blog-seed.json";
import newsSeed from "@content/news-seed.json";
import icons from "@content/icons.json";

export type Block = [string, ...unknown[]];
export type Family = { id: string; name: string; icon: string; blurb: string };
export type Segment = Family;
export type Service = { id: string; fam: string; segs: string[]; badge: string; name: string; short: string; lead: string; does: string[]; gets: string[]; note: string; areas: string[] };

export const S = site as unknown as {
  settings: Record<string, string>; families: Family[]; segments: Segment[];
  badges: Record<string, { label: string; tone: string; long: string }>;
  process: { id: string; name: string; who: string; text: string }[]; packages: { id: string; name: string; what: string; label: string }[];
  modules: { name: string; icon: string; text: string }[]; addons: string[]; moat: { icon: string; title: string; text: string }[];
  compareThem: string[]; compareUs: string[]; values: { title: string; text: string }[];
  about: { vision: string; meaning: string; how: string }; partners: { intro: string; points: string[] }; careers: { intro: string; how: string[] };
  faq: [string, string][];
};
export const SERVICES = services as unknown as Service[];
export const LIBRARY = library as unknown as any[];
export const HB = handbooks as unknown as any;
export const FMT = formats as unknown as { products: any[]; kits: any[] };
export const BLOG_SEED = blogSeed as unknown as any[];
export const NEWS_SEED = newsSeed as unknown as any[];
export const ICONS = icons as unknown as Record<string, string>;

export const fam = (id: string) => S.families.find(f => f.id === id);
export const svc = (id: string) => SERVICES.find(s => s.id === id);
export const seg = (id: string) => S.segments.find(s => s.id === id);
export const area = (id: string) => LIBRARY.find(a => a.id === id);
export const book = (slug: string) => HB.products.find((b: any) => b.slug === slug);
export const fmBySku = (sku: string) => FMT.products.find(p => p.sku === sku);
export const kitBySku = (sku: string) => FMT.kits.find(k => k.sku === sku);

/** URL-safe slugs for segments, used in /services/for/<slug> */
export const SEG_SLUG: Record<string, string> = { st: "startups", co: "private-companies", li: "listed-entities", fi: "llps-firms-proprietors", in: "individuals-hnis", ov: "companies-abroad", ba: "banks-nbfcs-insurers", np: "trusts-non-profits" };
export const segBySlug = (slug: string) => S.segments.find(s => SEG_SLUG[s.id] === slug);

export const ic = (name: string, cls = "ic") => (ICONS[name] || "").replace('class="ic"', `class="${cls}"`);

const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const toDate = (iso: string) => { const s = String(iso ?? ""); if (!s) return null; const d = new Date(s.length === 10 ? s + "T00:00:00" : s); return isNaN(+d) ? null : d; };
export const fmtDate = (iso: string) => { const d = toDate(iso); return d ? `${d.getDate()} ${MONTH[d.getMonth()]} ${d.getFullYear()}` : String(iso ?? ""); };
export const shortDate = (iso: string) => { const d = toDate(iso); return d ? `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}` : String(iso ?? ""); };
export const inr = (n: number) => "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });
export const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;
