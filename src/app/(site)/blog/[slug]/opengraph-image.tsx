import { ogImage, OG_SIZE } from "@/lib/og";
import { getPost, getPosts } from "@/lib/posts";
import { fmtDate } from "@/lib/content";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "An article from the FinoVeda blog";
export async function generateStaticParams() { return (await getPosts("blog")).map(p => ({ slug: p.slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getPost("blog", (await params).slug);
  return ogImage({ kicker: p ? `Blog · ${p.tags[0] || "FinoVeda"}` : "Blog", title: p?.title || "FinoVeda blog", foot: p ? fmtDate(p.date) : undefined });
}
