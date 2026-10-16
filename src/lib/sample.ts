import "server-only";
import books from "@content/books.json";

/* A handbook's "Look inside": title page, full contents and the opening of chapter 1, as they appear in the book.
   The text is FinoVeda's own published copy and carries a little inline markup (bold, emphasis), so it is set as HTML. */
type Blk = [string, ...any[]]; // eslint-disable-line @typescript-eslint/no-explicit-any
type Book = { toc: [string, string | number, string][]; part?: { k: string; t: string; lede?: string }; ch: { k: string; t: string; promise: string; min: string; will?: string[]; scene?: string[]; blocks: Blk[] } };
const B = books as unknown as Record<string, Book>;
export const hasSample = (slug: string) => !!B[slug];

const esc = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const split = (t: string) => { const i = t.indexOf(" — "); return i > 0 ? [t.slice(0, i), t.slice(i + 3)] : [t, ""]; };
const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const plain = (h: string) => h.replace(/<[^>]+>/g, "");
const stop = (s: string) => (/[.!?]$/.test(plain(s).trim()) ? s : s + ".");
const TICK = '<svg class="ic" aria-hidden="true" viewBox="0 0 256 256" fill="currentColor"><path d="M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"/></svg>';

function block(x: Blk): string {
  const t = x[0];
  if (t === "h") return `<h3>${x[1] ? `<span class="sn">${esc(x[1])}</span>` : ""}${x[2]}</h3>`;
  if (t === "h4") return `<h4>${x[1]}</h4>`;
  if (t === "p") return `<p>${x[1]}</p>`;
  if (t === "res") return `<p class="res">${x[1]}</p>`;
  if (t === "ci") return `<p class="ci">${x[1]}</p>`;
  if (t === "q") return `<blockquote class="pq">${x[1]}</blockquote>`;
  if (t === "st") return `<div class="figs">${(x[1] as string[][]).map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>`;
  if (t === "t") return `<div class="table-wrap" tabindex="0" role="region" aria-label="${esc(plain(x[1] || "Table"))}"><table>${x[1] ? `<caption>${x[1]}</caption>` : ""}<thead><tr>${(x[2] as string[]).map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${(x[3] as string[][]).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if (t === "cmp") return `<div class="pcmp">${(x[1] as [string, string[], string[]?][]).map(c => `<div><h4>${c[0]}</h4>${c[1].length ? `<ul>${c[1].map(i => `<li>${i}</li>`).join("")}</ul>` : ""}${(c[2] || []).map(p => `<p>${p}</p>`).join("")}</div>`).join("")}</div>`;
  if (t === "fl") return `<ol class="pfl">${(x[1] as string[]).map((s, i) => `<li><b>${i + 1}</b><span>${s}</span></li>`).join("")}</ol>`;
  if (t === "tl") return `<ol class="ptl">${(x[1] as string[][]).map(s => `<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join("")}</ol>`;
  if (t === "ul" || t === "ol") return `<${t} class="pl">${(x[1] as string[]).map(s => `<li>${s}</li>`).join("")}</${t}>`;
  if (t === "fig") return `<figure class="pfig">${x[1]}${x[2] ? `<figcaption>${x[2]}</figcaption>` : ""}</figure>`;
  if (t === "c") return `<div class="pbox ${esc(x[1])}">${x[2] ? `<h4>${x[2]}</h4>` : ""}${(x[3] as Blk[]).map(block).join("")}</div>`;
  if (t === "ex") return `<div class="pbox ex">${x[1] ? `<h4>${x[1]}</h4>` : ""}${(x[2] as Blk[]).map(block).join("")}</div>`;
  if (t === "fmt") return `<div class="pbox fmt"><h4>${x[1]}</h4>${x[2] ? `<p class="ci">${x[2]}</p>` : ""}${(x[3] as Blk[]).map(block).join("")}</div>`;
  if (t === "dec") return `<div class="pbox dec"><p class="q">${x[1]}</p>${(x[2] as string[][]).map(o => `<div class="opt"><h4>${o[1]}</h4><p>${o[2]}</p></div>`).join("")}</div>`;
  return "";
}

export function sampleHTML(slug: string, b: { title: string; chapter_count: number | string; stated: string }) {
  const bk = B[slug]; if (!bk) return null;
  let appx = false;
  const toc = bk.toc.map(([k, n, t]) => {
    if (k === "p") return `<li class="part">Part ${esc(n)}. ${esc(t)}</li>`;
    const pre = k === "a" && !appx ? ((appx = true), `<li class="part">Appendices</li>`) : "";
    const [a, s] = split(String(t));
    return pre + `<li><span class="n">${esc(n)}</span><span><b>${esc(a)}</b>${s ? `<span>${esc(cap(s))}</span>` : ""}</span></li>`;
  }).join("");
  const c = bk.ch, [ct, cs] = split(c.t);
  const parts = bk.toc.filter(x => x[0] === "p").length, apps = bk.toc.filter(x => x[0] === "a").length;
  const part = bk.part ? `<section class="spart"><p class="k">${bk.part.k}</p><h2>${bk.part.t}</h2>${bk.part.lede ? `<p>${bk.part.lede}</p>` : ""}</section>` : "";
  const chapter = `<section class="sch"><p class="k">${c.k}. ${c.min}</p><h2>${ct}</h2><p class="dek">${cs ? stop(cap(cs)) + " " : ""}${c.promise}</p>
    ${(c.will || []).length ? `<ul class="ob">${c.will!.map(w => `<li>${TICK}<span>${w}</span></li>`).join("")}</ul>` : ""}
    ${(c.scene || []).map(p => `<p class="scene">${p}</p>`).join("")}
    ${c.blocks.map(block).join("")}
    <div class="endnote"><p class="k">The sample ends here</p><p>Chapter 1 continues in the book. ${esc(b.title)} has ${esc(b.chapter_count)} chapters in ${parts} parts${apps ? ` and ${apps} appendices` : ""}, ${esc(String(b.stated || "").replace(/^S/, "s"))}.</p></div></section>`;
  return { toc: `<ol class="ptoc">${toc}</ol>`, body: part + chapter };
}
