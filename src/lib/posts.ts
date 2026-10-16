import "server-only";
import { unstable_cache } from "next/cache";
import { anon } from "./supabase";
import { BLOG_SEED, NEWS_SEED } from "./content";
import type { LBlock } from "./library";

export type Post = {
  slug: string; kind: "blog" | "news"; title: string; dek: string; body: LBlock[]; tags: string[]; author: string; date: string; readMins: number;
  sources: { title: string; url?: string }[]; area: string; newsKind: string; summary: string; source: { title?: string; url?: string } | null;
  coverUrl: string; coverAlt: string; updatedAt: string;
};

const fromSeed = (p: any): Post => ({
  slug: p.id, kind: p.kind === "news" ? "news" : "blog", title: p.title, dek: p.dek || "", body: p.body || [], tags: p.tags || [], author: p.author || "FinoVeda Editorial",
  date: p.date, readMins: Number(p.readMins) || 5, sources: p.sources || [], area: p.area || "", newsKind: p.newsKind || "", summary: p.summary || "", source: p.source || null,
  coverUrl: "", coverAlt: "", updatedAt: p.date,
});
const fromRow = (r: any): Post => ({
  slug: r.slug, kind: r.kind, title: r.title, dek: r.dek || "", body: Array.isArray(r.body) ? r.body : [], tags: r.tags || [], author: r.author || "FinoVeda Editorial",
  date: String(r.date || "").slice(0, 10), readMins: Number(r.read_mins) || 5, sources: Array.isArray(r.sources) ? r.sources : [], area: r.area || "", newsKind: r.news_kind || "",
  summary: r.summary || "", source: r.source || null, coverUrl: r.cover_url || "", coverAlt: r.cover_alt || "", updatedAt: String(r.updated_at || r.date || ""),
});

/** Published posts from the back office. The launch articles ship with the site and stand in when the database
    cannot be read or holds none of that kind yet. */
export const getPosts = unstable_cache(async (kind: "blog" | "news"): Promise<Post[]> => {
  const seed = (kind === "blog" ? BLOG_SEED : NEWS_SEED).map(p => fromSeed({ ...p, kind })).sort((a, b) => b.date.localeCompare(a.date));
  const db = anon();
  if (!db) return seed;
  try {
    const { data, error } = await db.from("posts").select("*").eq("kind", kind).eq("status", "published").order("date", { ascending: false }).limit(500);
    if (error || !data) return seed;
    // until the launch articles are imported in the back office, the built-in copies stand in
    return data.length ? data.map(fromRow) : seed;
  } catch { return seed; }
}, ["posts-v1"], { tags: ["posts"], revalidate: 3600 });

export async function getPost(kind: "blog" | "news", slug: string) { return (await getPosts(kind)).find(p => p.slug === slug) || null; }

export type Job = { slug: string; title: string; team: string; location: string; kind: string; summary: string; body: unknown; created_at: string };
export const getJobs = unstable_cache(async (): Promise<Job[]> => {
  const db = anon();
  if (!db) return [];
  try {
    const { data } = await db.from("jobs").select("slug,title,team,location,kind,summary,body,created_at").eq("status", "open").order("created_at", { ascending: false });
    return (data || []) as Job[];
  } catch { return []; }
}, ["jobs-v1"], { tags: ["jobs"], revalidate: 3600 });

/** Launch articles in the shape of a posts row, for the back office import. */
export function seedRows(kind: "blog" | "news") {
  return (kind === "blog" ? BLOG_SEED : NEWS_SEED).map((p: any) => ({
    kind, slug: p.id, title: p.title, dek: p.dek || "", body: p.body || [], tags: p.tags || [], author: p.author || "FinoVeda Editorial", date: p.date,
    read_mins: Number(p.readMins) || (kind === "news" ? 1 : 5), sources: p.sources || [], area: p.area || "", news_kind: p.newsKind || "", summary: p.summary || "", source: p.source || null, status: "published",
  }));
}
