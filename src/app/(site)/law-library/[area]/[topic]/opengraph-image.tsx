import { ogImage, OG_SIZE } from "@/lib/og";
import { AREAS, findTopic } from "@/lib/library";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A page from the FinoVeda law library";
export function generateStaticParams() { return AREAS.flatMap(a => a.parts.flatMap(p => p.topics.map(t => ({ area: a.id, topic: t.id })))); }
export default async function Image({ params }: { params: Promise<{ area: string; topic: string }> }) {
  const { area, topic } = await params;
  const x = findTopic(area, topic);
  return ogImage({ kicker: x ? `Law library · ${x.a.name}` : "Law library", title: x?.t.title || "The law, in plain words", foot: x ? `Law stated as at ${x.a.lawAsAt}` : undefined });
}
