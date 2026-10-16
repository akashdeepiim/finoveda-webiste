import "server-only";
import { LIBRARY } from "./content";

export type LBlock = { t: string; x?: string; items?: string[]; head?: string[]; rows?: string[][]; cap?: string };
export type Topic = { id: string; title: string; dek: string; body: LBlock[]; facts?: { k: string; v: string }[]; sources?: string[]; related?: string[] };
export type Part = { id: string; name: string; summary?: string; topics: Topic[] };
export type Area = { id: string; name: string; lawAsAt: string; tagline?: string; intro: string; glance?: { k: string; v: string }[]; parts: Part[]; updated?: string; icon: string; formats: string };

export const AREAS = LIBRARY as Area[];
export const areaById = (id: string) => AREAS.find(a => a.id === id);
export const topicCount = (a: Area) => a.parts.reduce((s, p) => s + p.topics.length, 0);

export function findTopic(aid: string, tid: string) {
  const a = areaById(aid); if (!a) return null;
  const flat: { p: Part; t: Topic }[] = [];
  a.parts.forEach(p => p.topics.forEach(t => flat.push({ p, t })));
  const i = flat.findIndex(x => x.t.id === tid);
  if (i < 0) return null;
  return { a, p: flat[i].p, t: flat[i].t, prev: flat[i - 1], next: flat[i + 1], rel: (flat[i].t.related || []).map(r => flat.find(x => x.t.id === r)).filter(Boolean) as { p: Part; t: Topic }[] };
}

/** Blog tags and news areas that have a matching area of the law library. */
export const TAG_AREA: Record<string, string> = { GST: "gst", "Income Tax": "income-tax", "Company Law": "company-law", Labour: "labour", Payroll: "labour", "Data Protection": "audit", "Finance Operations": "accounting" };
export const NEWS_AREA: Record<string, string> = { GST: "gst", "Income Tax": "income-tax", "Company Law": "company-law", Labour: "labour", Securities: "securities", "RBI & FEMA": "fema", "Data Protection": "audit", Audit: "audit", Accounting: "accounting" };
export const START_HERE: [string, string][] = [["gst", "who-must-register"], ["income-tax", "return-filing-due-dates"], ["company-law", "company-annual-calendar"], ["labour", "provident-fund"], ["income-tax", "tds-rates"], ["company-law", "structures-compared"]];

const blockText = (body: LBlock[]) => (body || []).map(b => b.x || (b.items || []).join(" ") || (b.rows || []).map(r => r.join(" ")).join(" ") || "").join(" ");

type Row = { a: Area; p: Part; t: Topic; title: string; hay: string; text: string };
let IDX: Row[] | null = null;
function index() {
  if (IDX) return IDX;
  IDX = [];
  for (const a of AREAS) for (const p of a.parts) for (const t of p.topics) {
    const text = t.dek + " " + blockText(t.body);
    IDX.push({ a, p, t, title: t.title.toLowerCase(), text, hay: (t.title + " " + text + " " + (t.facts || []).map(f => f.k + " " + f.v).join(" ") + " " + (t.sources || []).join(" ")).toLowerCase() });
  }
  return IDX;
}
export const qTerms = (q: string) => String(q || "").toLowerCase().split(/\s+/).filter(w => w.length > 1).slice(0, 8);

/** Plain word search over every topic: titles weigh more than body text, and every word must appear. */
export function searchLibrary(q: string) {
  const terms = qTerms(q);
  if (!terms.length) return [];
  const out: (Row & { s: number; snip: string })[] = [];
  for (const r of index()) {
    let s = 0, miss = false;
    for (const w of terms) { if (r.title.includes(w)) s += 5; const c = r.hay.split(w).length - 1; if (!c) { miss = true; break; } s += Math.min(c, 6); }
    if (miss) continue;
    const i = Math.max(0, r.text.toLowerCase().indexOf(terms[0]) - 70);
    out.push({ ...r, s, snip: (i ? "…" : "") + r.text.slice(i, i + 200) + "…" });
  }
  return out.sort((x, y) => y.s - x.s).slice(0, 25);
}
