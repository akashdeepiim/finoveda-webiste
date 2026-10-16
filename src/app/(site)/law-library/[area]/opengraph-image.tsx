import { ogImage, OG_SIZE } from "@/lib/og";
import { AREAS, areaById } from "@/lib/library";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "An area of the FinoVeda law library";
export function generateStaticParams() { return AREAS.map(a => ({ area: a.id })); }
export default async function Image({ params }: { params: Promise<{ area: string }> }) {
  const a = areaById((await params).area);
  return ogImage({ kicker: "Law library", title: a ? `${a.name}, in plain words.` : "The law, in plain words", foot: a ? `Law stated as at ${a.lawAsAt}` : undefined });
}
