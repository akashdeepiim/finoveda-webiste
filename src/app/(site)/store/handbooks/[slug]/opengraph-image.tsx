import { ogImage, OG_SIZE } from "@/lib/og";
import { BOOKS } from "@/lib/store-view";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A FinoVeda handbook";
export function generateStaticParams() { return BOOKS.map(b => ({ slug: b.slug })); }
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const b = BOOKS.find(x => x.slug === slug);
  return ogImage({ kicker: b ? `${b.series_name} · Volume ${b.volume}` : "FinoVeda Handbooks", title: b ? `${b.title}: ${b.subtitle}` : "FinoVeda Handbooks", foot: b?.stated });
}
