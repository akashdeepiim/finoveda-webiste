import { ogImage, OG_SIZE } from "@/lib/og";
import { SERVICES, fam, svc } from "@/lib/content";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A FinoVeda service";
export function generateStaticParams() { return SERVICES.map(s => ({ id: s.id })); }
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const s = svc((await params).id);
  return ogImage({ kicker: s ? fam(s.fam)?.name || "Services" : "Services", title: s ? `${s.name}. ${s.short}.` : "FinoVeda services", foot: "Scope and timing agreed for each engagement." });
}
