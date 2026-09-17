import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { insights } from "@/lib/insights";

export const alt = "Finoveda field note";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = insights.find((item) => item.slug === slug);
  if (!insight) notFound();

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#081b45", color: "#fbfdff", padding: "58px 66px", fontFamily: "Arial, sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", right: "-160px", top: "-150px", width: "610px", height: "610px", borderRadius: "50%", background: "radial-gradient(circle, rgba(63,111,255,.52), rgba(63,111,255,0) 68%)", display: "flex" }} />
      <div style={{ position: "absolute", right: "45px", bottom: "-170px", width: "460px", height: "460px", border: "1px solid rgba(130,173,255,.28)", borderRadius: "50%", display: "flex" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "13px", fontSize: 28, fontWeight: 800 }}><div style={{ width: 46, height: 46, background: "#3f6fff", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>F↗</div>finoveda</div>
          <div style={{ color: "#ff927b", fontSize: 15, fontWeight: 700, letterSpacing: "2px" }}>FIELD NOTE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 930 }}>
          <div style={{ color: "#a9b8d6", fontSize: 16, fontWeight: 700, letterSpacing: "2.5px", marginBottom: 22, textTransform: "uppercase" }}>{insight.category}</div>
          <div style={{ fontSize: 62, fontWeight: 750, letterSpacing: "-3.4px", lineHeight: 1.01 }}>{insight.title}</div>
        </div>
        <div style={{ color: "#93a7cb", display: "flex", justifyContent: "space-between", fontSize: 15 }}><span>Finance operations for Indian startups</span><span>{insight.readTime}</span></div>
      </div>
    </div>,
    size,
  );
}
