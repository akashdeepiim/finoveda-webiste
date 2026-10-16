/* FinoVeda Business Health Check: website door.
   Engine ported from FinoVeda Onboard rule packs HC-2026.09 (health) and IR-2026.09 (readiness).
   Prospects see bands only; scores, findings and fixes come with onboarding.
   The same code runs in the browser (to show the bands) and on the server (to store them with the answers). */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Q = Record<string, string>;
export type Band = { word: string; tone: "good" | "warning" | "serious" | "critical" };
export type Item = { k: string; label: string; opts: [string, string][]; when?: (q: Q) => boolean };

const num = (v: unknown) => { const n = parseFloat(String(v ?? "").replace(/,/g, "")); return isFinite(n) ? n : 0; };
const has = (v: unknown) => v !== undefined && v !== null && v !== "";
const round1 = (n: number) => Math.round(n * 10) / 10;
const clamp = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));

export const ENTITY: Record<string, { label: string; group: string }> = {
  pvt: { label: "Private limited company", group: "company" }, public: { label: "Public limited company", group: "company" }, opc: { label: "One Person Company", group: "company" },
  sec8: { label: "Section 8 company", group: "company" }, llp: { label: "Limited liability partnership", group: "llp" }, firm: { label: "Partnership firm", group: "firm" },
  prop: { label: "Sole proprietorship", group: "individual" }, ind: { label: "Individual or professional", group: "individual" }, huf: { label: "Hindu Undivided Family", group: "individual" },
  overseas: { label: "Company outside India", group: "overseas" },
};
const OPT: Record<string, [string, string][]> = {
  bankrec: [["monthly", "Monthly, up to date"], ["quarter", "Within the last quarter"], ["yearly", "Once a year"], ["never", "Never"]],
  system: [["software", "Accounting software (Tally, ERP or cloud)"], ["spreadsheet", "Spreadsheets"], ["manual", "Manual books or none"]],
  gst: [["ontime", "All filed on time"], ["late", "All filed, some late"], ["p12", "1-2 months pending"], ["p35", "3-5 months pending"], ["p6", "6 or more months pending"], ["cancelled", "Registration cancelled or suspended"]],
  tds: [["ontime", "Deducted, paid and filed on time"], ["late", "Filed, some late"], ["default", "Defaults, or returns not filed"], ["na", "No TDS obligations"]],
  itr: [["ontime", "All 3 filed on time"], ["late", "All 3 filed, some late"], ["missing1", "One year not filed"], ["missing2", "Two or more years not filed"]],
  roc: [["ontime", "All filed on time"], ["late", "Filed, some late"], ["pending1", "One year pending"], ["pending2", "Two or more years pending"]],
  notices: [["none", "None open"], ["replied", "Replied, or under appeal"], ["unattended", "Received, not attended"]],
  agreements: [["all", "All key agreements in writing"], ["some", "Some"], ["none", "None"]],
  approvals: [["always", "Always two people"], ["abovelimit", "Above a set limit"], ["none", "No approval step"]],
  audited: [["audited", "Audited (statutory or tax audit)"], ["unaudited", "Unaudited but complete"], ["none", "Not prepared"]],
  cmr: [["r13", "CMR 1-3"], ["r46", "CMR 4-6"], ["r710", "CMR 7-10"], ["unknown", "Not known"]],
  yesno: [["yes", "Yes"], ["no", "No"]],
};
export const QUICK: { g: string; items: Item[] }[] = [
  { g: "Your business and books", items: [
    { k: "type", label: "Type of business", opts: Object.entries(ENTITY).map(([k, v]) => [k, v.label]) },
    { k: "gst", label: "Registered under GST?", opts: OPT.yesno, when: q => q.type !== "overseas" },
    { k: "backlog", label: "How far behind are the books?", opts: [["0", "Up to date"], ["2", "2-3 months"], ["5", "4-6 months"], ["9", "7-12 months"], ["13", "More than 12 months"]] },
    { k: "bankrec", label: "How often are bank accounts reconciled?", opts: OPT.bankrec },
    { k: "system", label: "Where are the books kept?", opts: OPT.system }] },
  { g: "Compliance", items: [
    { k: "gstf", label: "GST returns", opts: OPT.gst, when: q => q.gst === "yes" && q.type !== "overseas" },
    { k: "itr", label: "Income-tax returns, last 3 years", opts: OPT.itr, when: q => q.type !== "overseas" },
    { k: "tds", label: "TDS and TCS", opts: OPT.tds, when: q => q.type !== "overseas" },
    { k: "roc", label: "ROC annual filings", opts: OPT.roc, when: q => ["pvt", "public", "opc", "sec8", "llp"].includes(q.type) },
    { k: "notices", label: "Open notices and demands", opts: OPT.notices }] },
  { g: "Performance, governance and funding", items: [
    { k: "growth", label: "Revenue last year compared with the year before", opts: [["g20", "Grew 20% or more"], ["g5", "Grew 5-20%"], ["flat", "Roughly flat"], ["down", "Fell"]] },
    { k: "margin", label: "Operating margin last year", opts: [["m15", "15% or more"], ["m8", "8-15%"], ["m0", "0-8%"], ["loss", "Operating loss"]] },
    { k: "profit", label: "Profitable years out of the last 3", opts: [["3", "3"], ["2", "2"], ["1", "1"], ["0", "None"]] },
    { k: "liq", label: "Cash and receivables against what you owe in the next 12 months", opts: [["l1", "Comfortably more"], ["l2", "A little more"], ["l3", "About the same"], ["l4", "Less"]] },
    { k: "lev", label: "Borrowings against net worth", opts: [["none", "No borrowings"], ["low", "Less than net worth"], ["mid", "1-2 times net worth"], ["high", "More than 2 times"]] },
    { k: "agreements", label: "Key agreements in writing", opts: OPT.agreements },
    { k: "approvals", label: "Payment approvals", opts: OPT.approvals },
    { k: "audited", label: "Latest year's financial statements", opts: OPT.audited },
    { k: "conc", label: "Largest customer's share of revenue", opts: [["10", "Under 20%"], ["30", "20-40%"], ["50", "40-60%"], ["70", "Over 60%"]] },
    { k: "cmr", label: "CIBIL MSME Rank (CMR)", opts: OPT.cmr, when: q => q.type !== "overseas" }] }];
export const PACK = "HC-2026.09 · IR-2026.09";

const FIG = (rev: number, dc: number, pat: number, tax: number, int: number, dep: number, princ: number, ca: number, cl: number, cash: number, recv: number, inv: number, pay: number, nw: number, intang: number, borrow: number, ta: number, gstT: number) =>
  ({ rev, dc, pat, tax, int, dep, princ, ca, cl, cash, recv, inv, pay, nw, intang, borrow, ta, gstT });
const QUICK_FIG: Record<string, Record<string, number>> = { growth: { g20: .25, g5: .12, flat: .02, down: -.10 }, margin: { m15: .18, m8: .11, m0: .04, loss: -.05 }, liq: { l1: 1.6, l2: 1.2, l3: 1.02, l4: .8 }, lev: { none: 0, low: .6, mid: 1.5, high: 2.5 } };
function quickFigures(q: Q) {
  if (!q || !q.growth || !q.margin || !has(q.profit) || !q.liq || !q.lev) return [null, null, null];
  const g = QUICK_FIG.growth[q.growth], mg = QUICK_FIG.margin[q.margin], cr = QUICK_FIG.liq[q.liq], de = QUICK_FIG.lev[q.lev];
  const nw = 50, borrow = de * nw, int = borrow * .1, cl = 30; const rev3 = 100, rev2 = rev3 / (1 + g), rev1 = rev2; const eb = mg * rev3, pat3 = eb - int; const pos = num(q.profit);
  const pats = [0, 1, 2].map(i => (i >= 3 - pos ? 1 : -1));
  const mk = (rev: number, sign: number, isLatest: boolean) => FIG(rev, rev * .6, isLatest ? (pat3 > 0 && sign > 0 ? pat3 : sign > 0 ? 1 : -Math.abs(pat3 || 2)) : sign * 3, 0, int, 0, borrow * .15, cr * cl, cl, 12, 20, 8, 12, nw, 0, borrow, nw + cl + borrow, rev);
  return [mk(rev1, pats[0], false), mk(rev2, pats[1], false), mk(rev3, pats[2], true)];
}
function metrics(yrs: any[]) {
  const n = yrs.filter(Boolean).length; const m: any = { n }; const y3 = yrs[2], y2 = yrs[1]; if (!y3) return m; const f = (k: string) => num(y3[k]);
  m.rev = f("rev"); m.ebitda = f("pat") + f("tax") + f("int") + f("dep"); m.margin = m.rev > 0 ? m.ebitda / m.rev : null; m.growth = y2 && num(y2.rev) > 0 ? m.rev / num(y2.rev) - 1 : null;
  m.profitYears = yrs.filter(y => y && num(y.pat) > 0).length; m.cr = f("cl") > 0 ? f("ca") / f("cl") : (f("ca") > 0 ? 99 : null); m.nw = f("nw"); m.de = m.nw > 0 ? f("borrow") / m.nw : null;
  m.icr = f("int") > 0 ? m.ebitda / f("int") : Infinity; const dc = f("dc") > 0 ? f("dc") : m.rev; m.debtorDays = m.rev > 0 ? f("recv") / m.rev * 365 : 0; m.invDays = dc > 0 ? f("inv") / dc * 365 : 0; m.credDays = dc > 0 ? f("pay") / dc * 365 : 0;
  m.ccc = m.rev > 0 ? m.debtorDays + m.invDays - m.credDays : null; const cashLoss = -(f("pat") + f("dep")); m.burn = f("pat") < 0 && cashLoss > 0 ? cashLoss / 12 : 0; m.runway = m.burn > 0 ? f("cash") / m.burn : Infinity;
  m.dscr = (f("int") + f("princ")) > 0 ? (f("pat") + f("dep") + f("int")) / (f("int") + f("princ")) : null; m.tnw = m.nw - f("intang"); m.tol = f("ta") - m.nw; m.toltnw = m.tnw > 0 ? m.tol / m.tnw : null;
  m.gstGap = f("gstT") > 0 && m.rev > 0 ? Math.abs(f("gstT") - m.rev) / m.rev : null; return m;
}
function makeCtx(c: any) {
  const p = c.party || {}, a = c.answers || {}, t = p.type || "pvt", g = (ENTITY[t] || ENTITY.pvt).group; const gst = a.gstRegistered === "yes";
  const yrs = [0, 1, 2].map(i => { const y = (c.figures || [])[i]; return y && num(y.rev) > 0 ? y : null; });
  return { c, p, a, t, g, gst, yrs, isCompany: g === "company", isLLP: g === "llp", isFirm: g === "firm", isInd: g === "individual", isOverseas: g === "overseas", indian: g !== "overseas", m: metrics(yrs) };
}
type X = ReturnType<typeof makeCtx>;
const opt = (x: X, key: string, map: Record<string, number | null>) => { const v = x.a[key]; if (!has(v) || !(v in map) || map[v] === null) return null; return { f: map[v] as number }; };
const band4 = (val: number, cuts: number[]) => val >= cuts[0] ? 1 : val >= cuts[1] ? .6 : val >= cuts[2] ? .3 : 0;
const PILLARS = [{ id: "A", name: "Books hygiene and backlog", weight: 30 }, { id: "B", name: "Statutory compliance", weight: 30 }, { id: "C", name: "Financial health", weight: 25 }, { id: "D", name: "Governance and controls", weight: 15 }];
const RULES: { code: string; p: string; w: number; name: string; ev: (x: X) => { f: number } | null }[] = [
  { code: "A1", p: "A", w: 20, name: "Books written up to date", ev: x => { if (!has(x.a.backlog)) return null; const b = num(x.a.backlog); return { f: b <= 1 ? 1 : b <= 3 ? .6 : b <= 6 ? .3 : 0 }; } },
  { code: "A2", p: "A", w: 15, name: "Bank reconciliation", ev: x => opt(x, "bankrec", { monthly: 1, quarter: .6, yearly: .3, never: 0 }) },
  { code: "A3", p: "A", w: 10, name: "Accounting system", ev: x => opt(x, "system", { software: 1, spreadsheet: .3, manual: 0 }) },
  { code: "B1", p: "B", w: 15, name: "GST returns", ev: x => x.gst ? opt(x, "gst", { ontime: 1, late: .6, p12: .3, p35: 0, p6: 0, cancelled: 0 }) : null },
  { code: "B3", p: "B", w: 15, name: "TDS and TCS", ev: x => x.indian ? opt(x, "tds", { ontime: 1, late: .6, default: 0, na: null }) : null },
  { code: "B4", p: "B", w: 15, name: "Income-tax returns", ev: x => x.indian ? opt(x, "itr", { ontime: 1, late: .6, missing1: .3, missing2: 0 }) : null },
  { code: "B7", p: "B", w: 15, name: "ROC annual filings", ev: x => (x.isCompany || x.isLLP) ? opt(x, "roc", { ontime: 1, late: .6, pending1: .3, pending2: 0 }) : null },
  { code: "B10", p: "B", w: 10, name: "Notices and demands", ev: x => opt(x, "notices", { none: 1, replied: .6, unattended: 0 }) },
  { code: "C1", p: "C", w: 15, name: "Revenue growth", ev: x => x.m.growth == null ? null : { f: x.m.growth >= .2 ? 1 : x.m.growth >= .05 ? .6 : x.m.growth >= 0 ? .3 : 0 } },
  { code: "C2", p: "C", w: 15, name: "Operating margin", ev: x => x.m.margin == null ? null : { f: x.m.margin >= .15 ? 1 : x.m.margin >= .08 ? .6 : x.m.margin >= 0 ? .3 : 0 } },
  { code: "C3", p: "C", w: 10, name: "Profit record", ev: x => !x.m.n ? null : { f: [0, .3, .6, 1][x.m.profitYears] } },
  { code: "C4", p: "C", w: 15, name: "Liquidity", ev: x => x.m.cr == null ? null : { f: band4(x.m.cr, [1.33, 1.10, 1.0]) } },
  { code: "C5", p: "C", w: 15, name: "Leverage", ev: x => !x.m.n ? null : x.m.de == null ? { f: 0 } : { f: x.m.de <= 1 ? 1 : x.m.de <= 2 ? .6 : x.m.de <= 3 ? .3 : 0 } },
  { code: "C6", p: "C", w: 10, name: "Interest cover", ev: x => !x.m.n ? null : { f: x.m.icr === Infinity ? 1 : band4(x.m.icr, [3, 2, 1.25]) } },
  { code: "C7", p: "C", w: 10, name: "Cash conversion", ev: x => x.m.ccc == null ? null : { f: x.m.ccc <= 45 ? 1 : x.m.ccc <= 90 ? .6 : x.m.ccc <= 150 ? .3 : 0 } },
  { code: "C8", p: "C", w: 10, name: "Runway", ev: x => !x.m.n ? null : x.m.runway === Infinity ? { f: 1 } : { f: x.m.runway >= 18 ? 1 : x.m.runway >= 12 ? .6 : x.m.runway >= 6 ? .3 : 0 } },
  { code: "D4", p: "D", w: 15, name: "Key agreements in writing", ev: x => opt(x, "agreements", { all: 1, some: .6, none: 0 }) },
  { code: "D6", p: "D", w: 10, name: "Payment approvals", ev: x => opt(x, "approvals", { always: 1, abovelimit: .6, none: 0 }) }];
const FLAGS = [(x: X) => x.indian && ["missing1", "missing2"].includes(x.a.itr), (x: X) => x.gst && ["p6", "cancelled"].includes(x.a.gst), (x: X) => x.a.notices === "unattended", (x: X) => has(x.a.backlog) && num(x.a.backlog) > 12];
const healthBand = (s: number): Band => s >= 80 ? { word: "Healthy", tone: "good" } : s >= 60 ? { word: "Fair", tone: "warning" } : s >= 40 ? { word: "Weak", tone: "serious" } : { word: "Critical", tone: "critical" };
const readyBand = (s: number): Band => s >= 75 ? { word: "Ready", tone: "good" } : s >= 55 ? { word: "Nearly ready", tone: "warning" } : s >= 35 ? { word: "Needs work", tone: "serious" } : { word: "Not ready", tone: "critical" };
function runHealth(c: any) {
  const x = makeCtx(c); const rules = RULES.map(r => { const res = r.ev(x); return res ? { ...r, na: false, f: res.f } : { ...r, na: true, f: 0 }; });
  const pillars = PILLARS.map(P => { const rs = rules.filter(r => r.p === P.id && !r.na); const ws = rs.reduce((s, r) => s + r.w, 0); return { ...P, score: ws ? round1(rs.reduce((s, r) => s + r.f * r.w, 0) / ws * 100) : null }; });
  const live = pillars.filter(p => p.score != null); const W = live.reduce((s, p) => s + p.weight, 0); const raw = W ? live.reduce((s, p) => s + (p.score as number) * p.weight, 0) / W : 0;
  const flagged = FLAGS.some(f => f(x)); const score = round1(flagged && raw > 59 ? 59 : raw);
  const gaps = rules.filter(r => !r.na && r.f < 1).sort((a, b) => (1 - b.f) * b.w - (1 - a.f) * a.w).slice(0, 3).map(r => r.name);
  return { score, band: healthBand(score), pillars: pillars.map(p => ({ name: p.name, band: p.score == null ? null : healthBand(p.score) })), gaps, rules, pillarB: (pillars.find(p => p.id === "B") || ({} as any)).score as number | null, flagged };
}
type H = ReturnType<typeof runHealth>;
const ruleF = (h: H, code: string) => { const r = h.rules.find(r => r.code === code); return r && !r.na ? r.f : null; };
const comp = (max: number, pts: number | null) => ({ max, pts: pts == null ? null : round1(clamp(pts, 0, max)) });
function finish(parts: { max: number; pts: number | null }[], extra: Record<string, unknown>) {
  const live = parts.filter(p => p.pts != null); const max = live.reduce((s, p) => s + p.max, 0); const got = live.reduce((s, p) => s + (p.pts as number), 0); const score = max ? round1(got / max * 100) : null;
  return { ...extra, score, band: score == null ? null : readyBand(score) };
}
export type Readiness = { scored: boolean; note?: string; flag?: string; score?: number | null; band?: Band | null };
function runERI(c: any, h: H): Readiness {
  const x = makeCtx(c); const t = x.t;
  if (["firm", "prop", "ind", "huf"].includes(t)) return { scored: false, note: "Equity cannot be issued by this structure. A private limited company is the usual route to investors." };
  if (t === "sec8") return { scored: false, note: "A Section 8 company does not raise investor equity; grants and CSR funding are the usual route." };
  const a = x.a, f = (code: string) => ruleF(h, code); const conc = has(a.topCustomer) ? num(a.topCustomer) : null;
  const aud: Record<string, number> = { audited: 8, unaudited: 4, none: 0 };
  const parts = [comp(8, has(a.audited) ? aud[a.audited] : null), comp(5, f("A1") == null ? null : f("A1")! * 5), comp(20, h.pillarB == null ? null : h.pillarB / 100 * 20),
    comp(5, f("D4") == null ? null : f("D4")! * 5), comp(5, f("B10") == null ? null : f("B10")! * 5), comp(8, f("C1") == null ? null : f("C1")! * 8), comp(4, f("C2") == null ? null : f("C2")! * 4),
    comp(4, conc == null ? null : conc < 20 ? 4 : conc <= 40 ? 2.4 : conc <= 60 ? 1.2 : 0), comp(4, f("C8") == null ? null : f("C8")! * 4)];
  const flag = t === "opc" ? "Investors usually ask a One Person Company to convert to a private limited company first." : t === "llp" ? "Most equity investors ask an LLP to convert to a company before investing." : "";
  return finish(parts, { scored: true, flag }) as Readiness;
}
function runDRI(c: any, h: H): Readiness {
  const x = makeCtx(c), a = x.a, m = x.m, f = (code: string) => ruleF(h, code); let r1: number | null = null;
  if (m.n) { if (m.dscr != null) { r1 = m.dscr >= 1.5 ? 25 : m.dscr >= 1.25 ? 18 : m.dscr >= 1 ? 8 : 0; } else { r1 = m.ebitda > 0 ? 20 : 0; } }
  const r2 = !m.n ? null : m.toltnw == null ? 0 : m.toltnw <= 3 ? 15 : m.toltnw <= 4 ? 8 : 0; const r3 = m.cr == null ? null : m.cr >= 1.33 ? 10 : m.cr >= 1 ? 5 : 0; const r4 = !m.n ? null : [0, 3, 7, 12][m.profitYears];
  const cmrMap: Record<string, number> = { r13: 10, r46: 6, r710: 2, unknown: 5 }; const r5 = has(a.cmr) ? cmrMap[a.cmr] ?? null : null;
  let r6: number | null = null; const itr = f("B4") == null ? null : f("B4")! * 5; const aud = has(a.audited) ? (a.audited === "audited" ? 4 : 0) : null;
  if (itr != null || aud != null) { const got = (itr || 0) + (aud || 0); const max = (itr != null ? 5 : 0) + (aud != null ? 4 : 0); r6 = max ? got / max * 15 : null; }
  return finish([comp(25, r1), comp(15, r2), comp(10, r3), comp(15, r4), comp(15, r5), comp(15, r6)], { scored: true }) as Readiness;
}
export function items(q: Q) { const out: Item[] = []; QUICK.forEach(g => g.items.forEach(it => { if (!it.when || it.when(q)) out.push(it); })); return out; }
function toCase(q: Q) {
  const type = q.type || "pvt"; const a: Record<string, any> = {}; if (has(q.backlog)) a.backlog = num(q.backlog);
  ["bankrec", "system", "itr", "tds", "roc", "notices", "agreements", "approvals", "audited", "cmr"].forEach(k => { if (has(q[k])) a[k] = q[k]; });
  if (has(q.gstf)) a.gst = q.gstf; a.gstRegistered = q.gst === "yes" ? "yes" : "no"; if (has(q.conc)) a.topCustomer = num(q.conc);
  return { party: { type }, answers: a, figures: quickFigures(q) };
}
export function score(q: Q) { const c = toCase(q); const h = runHealth(c); return { h, eri: runERI(c, h), dri: runDRI(c, h) }; }
/** What the visitor sees and what is stored: bands, not scores. */
export function bands(q: Q) {
  const s = score(q);
  return {
    health: s.h.band.word, equity: s.eri.scored ? s.eri.band?.word || "" : "Not applicable", debt: s.dri.band?.word || "",
    pillars: s.h.pillars.map(p => ({ name: p.name, band: p.band?.word || "" })), gaps: s.h.gaps, note: s.eri.scored ? s.eri.flag || "" : s.eri.note || "", pack: PACK,
  };
}
/** Only the question keys and option values the engine knows survive. */
export function cleanAnswers(raw: Record<string, unknown>): Q {
  const q: Q = {};
  for (const g of QUICK) for (const it of g.items) { const v = raw[it.k]; if (typeof v === "string" && it.opts.some(o => o[0] === v)) q[it.k] = v; }
  const keep = new Set(items(q).map(i => i.k));
  for (const k of Object.keys(q)) if (!keep.has(k)) delete q[k];
  return q;
}
