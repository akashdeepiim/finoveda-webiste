import { ImageResponse } from "next/og";

export const alt = "Finoveda — Finance, one step ahead";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#081b45", color: "#fbfdff", padding: "62px 70px", fontFamily: "Arial, sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", background: "radial-gradient(circle at 82% 25%, rgba(63,111,255,.35), transparent 38%)" }} />
      <div style={{ position: "absolute", right: "-80px", bottom: "-130px", width: "540px", height: "540px", border: "1px solid rgba(130,173,255,.32)", borderRadius: "50%", display: "flex" }} />
      <div style={{ position: "absolute", right: "30px", bottom: "-20px", width: "350px", height: "350px", border: "1px solid rgba(255,255,255,.12)", borderRadius: "50%", display: "flex" }} />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", width: "100%" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: 28, fontWeight: 800, letterSpacing: "-1px" }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, background: "#3f6fff", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800 }}>F<span style={{ color: "#bfd4ff", fontSize: 18, marginLeft: 1 }}>↗</span></div>
          finoveda
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <div style={{ color: "#a3bbb2", fontSize: 17, fontWeight: 700, letterSpacing: "3px", marginBottom: 25 }}>FINANCE OPERATIONS FOR INDIAN STARTUPS</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 78, fontWeight: 700, letterSpacing: "-5px", lineHeight: .92 }}>
            <span>Build the company.</span>
            <span style={{ color: "#82adff" }}>Keep the numbers ahead.</span>
          </div>
        </div>
        <div style={{ color: "#93aaa1", display: "flex", gap: 28, fontSize: 16 }}><span>Books</span><span>Close</span><span>Compliance</span><span>Cash & runway</span><span>Reporting</span><span>Audit evidence</span></div>
      </div>
    </div>,
    size,
  );
}
