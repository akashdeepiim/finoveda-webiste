import type { MetadataRoute } from "next";
import { FMT, SEG_SLUG, SERVICES } from "@/lib/content";
import { AREAS } from "@/lib/library";
import { getPosts } from "@/lib/posts";
import { BOOKS, BUNDLES } from "@/lib/store-view";
import { hasSample } from "@/lib/sample";
import { SITE_URL } from "@/lib/env";
import legal from "@content/legal/index.json";

export const revalidate = 3600;
const iso = (d: string) => { const t = new Date(d.length === 10 ? d + "T00:00:00Z" : d); return isNaN(+t) ? undefined : t; };

/** Every public page; the back office, checkout and filtered views are left out. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const u = (p: string, o: Partial<MetadataRoute.Sitemap[number]> = {}) => ({ url: SITE_URL + p, ...o });
  const [blog, news] = await Promise.all([getPosts("blog"), getPosts("news")]);
  const lawDate = (d: string) => { const m = /(\d{1,2}) (\w+) (\d{4})/.exec(d || ""); return m ? iso(new Date(`${m[2]} ${m[1]}, ${m[3]} 00:00:00 UTC`).toISOString()) : undefined; };
  return [
    u("/", { changeFrequency: "weekly", priority: 1 }),
    ...["/services", "/how-we-work", "/why-finoveda", "/health-check", "/about", "/about/vision-mission-goals", "/contact", "/contact/book-a-call", "/contact/privacy-request", "/careers", "/for-professional-firms", "/law-library", "/blog", "/news", "/store", "/store/formats", "/legal"].map(p => u(p, { changeFrequency: "monthly", priority: 0.8 })),
    ...SERVICES.map(s => u(`/services/${s.id}`, { changeFrequency: "monthly", priority: 0.8 })),
    ...Object.values(SEG_SLUG).map(s => u(`/services/for/${s}`, { changeFrequency: "monthly", priority: 0.7 })),
    ...(legal as { slug: string }[]).map(d => u(`/legal/${d.slug}`, { changeFrequency: "yearly", priority: 0.4 })),
    ...AREAS.map(a => u(`/law-library/${a.id}`, { changeFrequency: "monthly", priority: 0.7, lastModified: lawDate(a.updated || a.lawAsAt) })),
    ...AREAS.flatMap(a => a.parts.flatMap(p => p.topics.map(t => u(`/law-library/${a.id}/${t.id}`, { changeFrequency: "monthly", priority: 0.6, lastModified: lawDate(a.lawAsAt) })))),
    ...blog.map(p => u(`/blog/${p.slug}`, { changeFrequency: "yearly", priority: 0.6, lastModified: iso(p.updatedAt || p.date) })),
    ...BOOKS.map(b => u(`/store/handbooks/${b.slug}`, { changeFrequency: "monthly", priority: 0.6 })),
    ...BOOKS.filter(b => hasSample(b.slug)).map(b => u(`/store/handbooks/${b.slug}/look-inside`, { changeFrequency: "monthly", priority: 0.4 })),
    ...BUNDLES.map(b => u(`/store/bundles/${b.key}`, { changeFrequency: "monthly", priority: 0.5 })),
    ...FMT.kits.map(k => u(`/store/kits/${k.sku}`, { changeFrequency: "monthly", priority: 0.5 })),
    ...FMT.products.map(p => u(`/store/formats/${p.sku}`, { changeFrequency: "monthly", priority: 0.4 })),
    ...(news.length ? [u("/news", { lastModified: iso(news[0].date) })] : []),
  ].filter((x, i, a) => a.findIndex(y => y.url === x.url) === i);
}
