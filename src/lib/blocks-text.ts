import type { LBlock } from "./library";

/* The post editor writes plain text with a few marks, stored as the same blocks the launch articles use:
     ## Heading            a heading
     - item               a bullet list (consecutive lines)
     | a | b |            a table (consecutive lines; the first row is the header)
     > text               a closing note
   Anything else is a paragraph; a blank line ends a paragraph. */
export function textToBlocks(src: string): LBlock[] {
  const out: LBlock[] = [];
  const paras = String(src || "").replace(/\r\n?/g, "\n").split(/\n{2,}/);
  for (const chunk of paras) {
    const lines = chunk.split("\n").map(l => l.trimEnd()).filter(l => l.trim());
    if (!lines.length) continue;
    if (lines.every(l => /^\s*[-*]\s+/.test(l))) { out.push({ t: "ul", items: lines.map(l => l.replace(/^\s*[-*]\s+/, "").trim()) }); continue; }
    if (lines.every(l => /^\s*\|.*\|\s*$/.test(l))) {
      const rows = lines.filter(l => !/^\s*\|[\s:|-]+\|\s*$/.test(l)).map(l => l.trim().slice(1, -1).split("|").map(c => c.trim()));
      out.push({ t: "table", head: rows[0], rows: rows.slice(1) }); continue;
    }
    let para: string[] = [];
    const flush = () => { if (para.length) out.push({ t: "p", x: para.join(" ") }); para = []; };
    for (const l of lines) {
      if (/^##\s+/.test(l)) { flush(); out.push({ t: "h", x: l.replace(/^##\s+/, "").trim() }); }
      else if (/^>\s+/.test(l)) { flush(); out.push({ t: "note", x: l.replace(/^>\s+/, "").trim() }); }
      else para.push(l.trim());
    }
    flush();
  }
  return out;
}

export function blocksToText(body: LBlock[]): string {
  return (body || []).map(b => {
    if (b.t === "h") return `## ${b.x || ""}`;
    if (b.t === "ul") return (b.items || []).map(i => `- ${i}`).join("\n");
    if (b.t === "note") return `> ${b.x || ""}`;
    if (b.t === "table") return [b.head || [], ...(b.rows || [])].map(r => `| ${r.join(" | ")} |`).join("\n");
    return b.x || "";
  }).join("\n\n");
}
