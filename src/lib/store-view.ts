import "server-only";
import { FMT, HB } from "./content";

export const PRO_SERIES = ["practitioner", "practice"];
export const gstNote = (gstin: string) => gstin ? "Prices include GST." : "FinoVeda is not yet registered for GST, so no GST is charged.";
export const gstShort = (gstin: string) => gstin ? "incl. GST" : "No GST charged";
export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const FM_AREAS = [...new Set(FMT.products.map(p => p.area as string))];
export const areaBySlug = (s: string) => FM_AREAS.find(a => slugify(a) === s) || "";
export const fillUrl = (base: string, p: { slug?: string }) => base && /^https:\/\//.test(base) && p.slug ? `${base.replace(/\/$/, "")}/p/${encodeURIComponent(p.slug)}` : "";
export type Book = { slug: string; series: string; series_name: string; volume: number; title: string; subtitle: string; hook: string; for: string; not_for: string; outcomes: string[];
  inside: { part: string; chapters: number }[]; chapter_count: number; appendices: string; formats: string[]; stated: string; price_list: number; price_offer: number;
  faqs: { q: string; a: string }[]; pages_est: number; minutes: number; meta: string };
export const BOOKS = HB.products as Book[];
export const SERIES = HB.series as { key: string; name: string; reader: string; blurb: string; titles: string[] }[];
export const BUNDLES = HB.bundles as { key: string; name: string; titles: string[]; price: number; sep: number; blurb: string }[];
