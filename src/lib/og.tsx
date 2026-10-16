import "server-only";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { LOGO_SVG } from "@/components/logo-svg";

export const OG_SIZE = { width: 1200, height: 630 };
const dir = join(process.cwd(), "src", "assets", "og");
let fonts: Promise<{ name: string; data: Buffer; weight: 400 | 500 | 700; style: "normal" }[]> | null = null;
const loadFonts = () => (fonts ||= Promise.all([
  readFile(join(dir, "host-grotesk-latin-700-normal.woff")).then(data => ({ name: "Host Grotesk", data, weight: 700 as const, style: "normal" as const })),
  readFile(join(dir, "host-grotesk-latin-500-normal.woff")).then(data => ({ name: "Host Grotesk", data, weight: 500 as const, style: "normal" as const })),
  readFile(join(dir, "fragment-mono-latin-400-normal.woff")).then(data => ({ name: "Fragment Mono", data, weight: 400 as const, style: "normal" as const })),
]));
const logo = (fill: string, accent: string) => "data:image/svg+xml;base64," + Buffer.from(LOGO_SVG.replace('<svg class="fv-logo"', `<svg width="440" height="93"`)
  .replace(/class="li"/g, `fill="${fill}"`).replace(/class="lv"/g, `fill="${accent}"`)).toString("base64");

/** The share card: a navy plate ruled like ledger paper, the kicker in mono, the title large, the wordmark and address below. */
export async function ogImage({ title, kicker, foot }: { title: string; kicker: string; foot?: string }) {
  const size = title.length > 90 ? 50 : title.length > 60 ? 58 : 68;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0B1A33", color: "#F7F5EF", padding: "64px 72px",
        backgroundImage: "linear-gradient(rgba(247,245,239,.05) 1px, transparent 1px)", backgroundSize: "100% 42px", fontFamily: "Host Grotesk" }}>
        <div style={{ position: "absolute", left: 52, top: 0, bottom: 0, width: 3, borderLeft: "1px solid rgba(201,138,27,.55)", borderRight: "1px solid rgba(201,138,27,.55)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "Fragment Mono", fontSize: 24, letterSpacing: 2, color: "#46D6A0", textTransform: "uppercase" }}>
          <div style={{ width: 40, height: 8, borderTop: "2px solid #46D6A0", borderBottom: "2px solid #46D6A0", display: "flex" }} />{kicker}
        </div>
        <div style={{ display: "flex", fontSize: size, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1040 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo("#F7F5EF", "#46D6A0")} width={330} height={70} alt="" />
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", fontFamily: "Fragment Mono", fontSize: 20, color: "#B9C3D3" }}>
            <span>{foot || "Finance, By The Book."}</span><span>www.finoveda.com</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await loadFonts() }
  );
}
