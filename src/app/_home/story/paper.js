// @ts-nocheck
/* the paper, the stamps, the signature and the ledger pages, drawn once on canvas */
/* ---------- paper: every voucher, stamp, signature and book page, drawn once on canvas ---------- */
const F = "'Host Grotesk', Arial, sans-serif", MONO = "'Fragment Mono', 'Courier New', monospace", SERIF = "Georgia, 'Times New Roman', serif", COUR = "'Courier New', Courier, monospace";
export const MARK = "M0 8H14.5V82L72.22 8H90.61L25.09 92H0Z M1 8H62.71L51.4 22.5H1Z M1 40.5H37.36L26.05 55H1Z";
export const CW = 512, CH = 704, ACOLS = 4, AROWS = 4;

function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function T(g, s, x, y, font, color, align = "left") { g.font = font; g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y); g.textAlign = "left"; }
function L(g, x1, y1, x2, y2, color, w = 1) { g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
function dbl(g, x1, x2, y, color) { L(g, x1, y, x2, y, color, 1.3); L(g, x1, y + 4, x2, y + 4, color, 1.3); }
function grain(g, W, H, amt, seed) {
  const d = g.getImageData(0, 0, W, H), a = d.data; let s = seed >>> 0 || 1;
  for (let i = 0; i < a.length; i += 4) { if (!a[i + 3]) continue; s = (s * 1664525 + 1013904223) >>> 0; const n = ((s >>> 24) / 255 - .5) * amt; a[i] += n; a[i + 1] += n; a[i + 2] += n; }
  g.putImageData(d, 0, 0);
}
function edge(g, W, H) { g.strokeStyle = "rgba(20,25,35,.10)"; g.lineWidth = 2; g.strokeRect(1, 1, W - 2, H - 2); }
function crease(g, W, H, y) { const gr = g.createLinearGradient(0, y - 6, 0, y + 6); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(.5, "rgba(0,0,0,.07)"); gr.addColorStop(.52, "rgba(255,255,255,.35)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, y - 6, W, 12); }
function moduleTag(g, H, name) { rr(g, 34, H - 50, 190, 28, 7); g.fillStyle = "#12284A"; g.fill(); const p = new Path2D(MARK); g.save(); g.translate(44, H - 45); g.scale(.19, .19); g.translate(0, -7); g.fillStyle = "#46D6A0"; g.fill(p); g.restore(); T(g, "Veritas " + name, 68, H - 31, `600 13px ${F}`, "#F7F5EF"); }

/* a tax-invoice family: invoices, credit notes, purchase orders, folios */
function inv(o) {
  return (g, W, H) => {
    const ink = o.ink || "#1B2433", mute = o.mute || "#69707E", acc = o.acc;
    g.fillStyle = o.paper || "#FFFFFF"; g.fillRect(0, 0, W, H);
    if (o.band) { g.fillStyle = acc; g.fillRect(0, 0, W, 9); }
    g.fillStyle = acc;
    if (o.logo === "circle") { g.beginPath(); g.arc(58, 68, 24, 0, Math.PI * 2); g.fill(); }
    else if (o.logo === "diamond") { g.save(); g.translate(58, 68); g.rotate(Math.PI / 4); g.fillRect(-18, -18, 36, 36); g.restore(); }
    else { rr(g, 34, 44, 48, 48, 10); g.fill(); }
    T(g, o.ini, 58, 75, `700 19px ${F}`, "#FFFFFF", "center");
    T(g, o.name, 98, 62, `700 24px ${o.nameFont || F}`, ink);
    T(g, o.addr, 98, 83, `400 13px ${F}`, mute);
    if (o.gstin) T(g, "GSTIN " + o.gstin, 98, 101, `400 12.5px ${MONO}`, mute);
    T(g, o.title, W - 34, 62, `800 16px ${F}`, acc, "right");
    T(g, o.no, W - 34, 83, `400 12.5px ${MONO}`, ink, "right");
    T(g, o.date, W - 34, 101, `400 13px ${F}`, mute, "right");
    L(g, 34, 124, W - 34, 124, ink, 2);
    T(g, o.toLabel || "Bill to", 34, 152, `600 12px ${F}`, mute);
    T(g, o.to, 34, 172, `600 16px ${F}`, ink);
    T(g, o.toAddr, 34, 191, `400 13px ${F}`, mute);
    let y = 232; g.fillStyle = o.head || "rgba(18,40,74,.06)"; g.fillRect(34, y - 20, W - 68, 30);
    T(g, "Description", 44, y, `600 12px ${F}`, ink); T(g, o.codeLabel || "HSN", W - 196, y, `600 12px ${F}`, ink); T(g, "Amount", W - 44, y, `600 12px ${F}`, ink, "right");
    y += 36;
    o.rows.forEach(r => {
      T(g, r[0], 44, y, `400 14px ${F}`, ink); if (r[1]) T(g, r[1], 44, y + 18, `400 12px ${F}`, mute);
      T(g, r[2] || "", W - 196, y, `400 12.5px ${MONO}`, mute); T(g, r[3], W - 44, y, `400 14px ${MONO}`, ink, "right");
      const ly = y + (r[1] ? 30 : 13); L(g, 34, ly, W - 34, ly, "rgba(20,25,35,.10)"); y += r[1] ? 50 : 31;
    });
    y += 8;
    o.tax.forEach(t => { T(g, t[0], W - 214, y, `400 13px ${F}`, mute); T(g, t[1], W - 44, y, `400 14px ${MONO}`, ink, "right"); y += 24; });
    L(g, W - 230, y - 11, W - 34, y - 11, ink, 1.4);
    T(g, "Total", W - 214, y + 13, `700 15px ${F}`, ink); T(g, o.total, W - 44, y + 13, `700 17px ${MONO}`, ink, "right");
    dbl(g, W - 176, W - 34, y + 22, ink);
    if (o.words) T(g, o.words, 34, y + 62, `italic 400 12.5px ${F}`, mute);
    const fy = H - (o.module ? 128 : 96);
    if (o.note) T(g, o.note, 34, fy, `400 12px ${F}`, mute);
    T(g, "for " + o.name, W - 44, fy, `600 13px ${F}`, ink, "right");
    L(g, W - 224, fy + 40, W - 44, fy + 40, "rgba(20,25,35,.28)");
    T(g, "Authorised signatory", W - 44, fy + 58, `400 12px ${F}`, mute, "right");
    if (o.module) moduleTag(g, H, o.module);
    if (o.crease) crease(g, W, H, o.crease);
  };
}

function receipt(g, W, H) {
  g.fillStyle = "#F3F2EC"; g.fillRect(0, 0, W, H);
  const x0 = 106, w = 300, y0 = 22, h = 640;
  g.fillStyle = "#F3F2EC"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + w, y0); g.lineTo(x0 + w, y0 + h);
  for (let i = 0; i <= 15; i++) g.lineTo(x0 + w - i * (w / 15), y0 + h + (i % 2 ? 11 : 0));
  g.closePath(); g.fill();
  const c = x0 + w / 2, ink = "#2A2A2A", soft = "#55565A";
  T(g, "CITY CABS", c, y0 + 54, `700 26px ${COUR}`, ink, "center");
  T(g, "Delhi NCR  Tel 011 4100 2200", c, y0 + 80, `400 13px ${COUR}`, soft, "center");
  L(g, x0 + 18, y0 + 100, x0 + w - 18, y0 + 100, "#9A9A9A", 1);
  const rows = [["Trip", "88341102"], ["Date", "18-08-2026"], ["Time", "09:14"], ["From", "Okhla Ph II"], ["To", "Connaught Pl"], ["Distance", "14.2 km"], ["Base fare", "480.00"], ["Waiting", "60.00"], ["Toll", "100.00"]];
  rows.forEach((r, i) => { const y = y0 + 132 + i * 30; T(g, r[0], x0 + 22, y, `400 15px ${COUR}`, soft); T(g, r[1], x0 + w - 22, y, `400 15px ${COUR}`, ink, "right"); });
  L(g, x0 + 18, y0 + 412, x0 + w - 18, y0 + 412, "#9A9A9A", 1);
  T(g, "TOTAL", x0 + 22, y0 + 448, `700 19px ${COUR}`, ink); T(g, "640.00", x0 + w - 22, y0 + 448, `700 19px ${COUR}`, ink, "right");
  T(g, "Paid by UPI", c, y0 + 486, `400 14px ${COUR}`, soft, "center");
  T(g, "Thank you for riding", c, y0 + 540, `400 13px ${COUR}`, soft, "center");
  for (let i = 0; i < 40; i++) { const bw = (i * 7) % 3 + 1; g.fillStyle = ink; g.fillRect(x0 + 50 + i * 5, y0 + 566, bw, 40); }
  const fade = g.createLinearGradient(x0, 0, x0 + w, 0); fade.addColorStop(0, "rgba(243,242,236,0)"); fade.addColorStop(.75, "rgba(243,242,236,0)"); fade.addColorStop(1, "rgba(243,242,236,.55)");
  g.fillStyle = fade; g.fillRect(x0, y0, w, h);
}

function bank(g, W, H) {
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#1E3A5F"; g.fillRect(0, 0, W, 86);
  g.fillStyle = "#E7B84A"; g.beginPath(); g.arc(56, 43, 18, 0, Math.PI * 2); g.fill();
  T(g, "Bharat Commerce Bank", 86, 40, `700 21px ${F}`, "#FFFFFF"); T(g, "Statement of account", 86, 62, `400 13px ${F}`, "#C9D6E8");
  T(g, "Kavya Organics", 34, 122, `700 16px ${F}`, "#1B2433"); T(g, "Current account  ****2217", 34, 142, `400 13px ${MONO}`, "#69707E");
  T(g, "1 Aug to 31 Aug 2026", W - 34, 122, `400 13px ${F}`, "#69707E", "right");
  let y = 180; g.fillStyle = "#EEF2F7"; g.fillRect(24, y - 20, W - 48, 28);
  [["Date", 34], ["Narration", 96]].forEach(c => T(g, c[0], c[1], y, `600 12px ${F}`, "#1B2433")); T(g, "Debit", 352, y, `600 12px ${F}`, "#1B2433", "right"); T(g, "Credit", 412, y, `600 12px ${F}`, "#1B2433", "right"); T(g, "Balance", W - 30, y, `600 12px ${F}`, "#1B2433", "right");
  const rows = [["01-08", "Opening balance", "", "", "6,04,620"], ["16-08", "NEFT SHARMA PACKAGING", "1,18,000", "", "4,86,620"], ["18-08", "UPI 88341102 CITY CABS", "640", "", "4,85,980"], ["20-08", "CARD SOFTWARE LICENCE", "6,999", "", "4,78,981"], ["22-08", "NEFT KRISHNA FOODS", "", "2,40,000", "7,18,981"], ["25-08", "GST PAYMENT CHALLAN", "32,410", "", "6,86,571"], ["28-08", "SALARY BATCH SEP", "4,12,300", "", "2,74,271"], ["30-08", "NEFT AL NOOR TRADING", "", "9,64,800", "12,39,071"]];
  y += 34;
  rows.forEach((r, i) => { if (i % 2) { g.fillStyle = "#F7F9FC"; g.fillRect(24, y - 18, W - 48, 30); }
    T(g, r[0], 34, y, `400 12px ${MONO}`, "#69707E"); T(g, r[1].length > 20 ? r[1].slice(0, 20) : r[1], 96, y, `400 12px ${F}`, "#1B2433");
    T(g, r[2], 352, y, `400 12px ${MONO}`, "#A8231C", "right"); T(g, r[3], 412, y, `400 12px ${MONO}`, "#11805C", "right"); T(g, r[4], W - 30, y, `400 12px ${MONO}`, "#1B2433", "right"); y += 34; });
  L(g, 24, y - 10, W - 24, y - 10, "#1B2433", 1.4);
  T(g, "Closing balance", 34, y + 16, `700 14px ${F}`, "#1B2433"); T(g, "12,39,071", W - 30, y + 16, `700 15px ${MONO}`, "#1B2433", "right");
  T(g, "This is a computer-generated statement and needs no signature.", 34, H - 40, `400 11.5px ${F}`, "#8A90A0");
  crease(g, W, H, 352);
}

function excel(g, W, H) {
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#107C41"; g.fillRect(0, 0, W, 40); T(g, "Stock register.xlsx", 16, 26, `600 14px ${F}`, "#FFFFFF");
  g.fillStyle = "#F3F3F3"; g.fillRect(0, 40, W, 30); T(g, "fx", 14, 61, `italic 600 13px ${SERIF}`, "#555"); T(g, "=B4+C4-D4", 44, 61, `400 13px ${MONO}`, "#222");
  const cols = [0, 34, 196, 262, 326, 390, W], top = 70, rh = 30;
  g.fillStyle = "#EDEDED"; g.fillRect(0, top, W, 24); g.fillRect(0, top, 34, H - top - 40);
  "ABCDEF".split("").forEach((ch, i) => T(g, ch, (cols[i + 1] + cols[i + 2]) / 2, top + 17, `400 12px ${F}`, "#555", "center"));
  const data = [["Stock register, August 2026", "", "", "", "", ""], ["", "", "", "", "", ""], ["Item", "Opening", "In", "Out", "Closing", "Value"],
    ["Groundnut oil 5 L", "420", "1,200", "1,380", "240", "1,53,600"], ["Mustard oil 1 L", "900", "2,400", "2,650", "650", "1,17,000"], ["Sesame oil 1 L", "310", "600", "720", "190", "60,800"],
    ["Coconut oil 500 ml", "520", "1,000", "1,180", "340", "51,000"], ["Packing boxes", "1,800", "2,000", "2,600", "1,200", "60,000"], ["Labels", "9,000", "10,000", "12,400", "6,600", "6,600"],
    ["", "", "", "", "", ""], ["Total", "", "", "", "", "4,49,000"]];
  data.forEach((row, r) => {
    const y = top + 24 + r * rh;
    T(g, String(r + 1), 17, y + 20, `400 11px ${F}`, "#555", "center");
    if (r === 2) { g.fillStyle = "#E2F0E8"; g.fillRect(34, y, W - 34, rh); }
    row.forEach((v, c) => { if (!v) return; const right = c > 0 && r !== 0; T(g, v, right ? cols[c + 2] - 8 : cols[c + 1] + 6, y + 20, `${r === 2 || r === 0 || r === 10 ? 700 : 400} ${r === 0 ? 14 : 12.5}px ${F}`, "#1F1F1F", right ? "right" : "left"); });
  });
  g.strokeStyle = "#D9DDE3"; g.lineWidth = 1;
  for (let r = 0; r <= data.length + 4; r++) { const y = top + 24 + r * rh; if (y > H - 40) break; L(g, 0, y, W, y, "#D9DDE3"); }
  cols.slice(1).forEach(x => L(g, x, top, x, H - 40, "#D9DDE3"));
  g.strokeStyle = "#107C41"; g.lineWidth = 3; g.strokeRect(cols[5], top + 24 + 3 * rh, cols[6] - cols[5] - 2, rh);
  g.fillStyle = "#F3F3F3"; g.fillRect(0, H - 40, W, 40); g.fillStyle = "#FFFFFF"; g.fillRect(40, H - 40, 76, 30);
  T(g, "Stock", 78, H - 20, `600 12px ${F}`, "#107C41", "center"); T(g, "Sales", 150, H - 20, `400 12px ${F}`, "#555", "center"); T(g, "Purchases", 222, H - 20, `400 12px ${F}`, "#555", "center");
}

function payslip(g, W, H) {
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#12284A"; g.fillRect(0, 0, W, 104);
  T(g, "Kavya Organics", 34, 46, `700 22px ${F}`, "#F7F5EF"); T(g, "Payslip for September 2026", 34, 74, `400 15px ${F}`, "#B9C3D3");
  const info = [["Employee", "Rohit Verma"], ["Code", "KO-031"], ["Designation", "Accounts executive"], ["Days paid", "30 of 30"], ["PAN", "AXXPV0000X"], ["UAN", "1009 4471 2218"]];
  info.forEach((r, i) => { const x = i % 2 ? 272 : 34, y = 140 + Math.floor(i / 2) * 40; T(g, r[0], x, y, `400 11.5px ${F}`, "#69707E"); T(g, r[1], x, y + 18, `600 14px ${r[0] === "PAN" || r[0] === "UAN" ? MONO : F}`, "#1B2433"); });
  let y = 288; g.fillStyle = "#EEF1F6"; g.fillRect(24, y - 20, W - 48, 30);
  T(g, "Earnings", 34, y, `700 13px ${F}`, "#12284A"); T(g, "Deductions", 272, y, `700 13px ${F}`, "#12284A");
  const earn = [["Basic", "31,200"], ["HRA", "12,480"], ["Special allowance", "18,720"]], ded = [["Provident fund", "3,744"], ["Income tax (TDS)", "4,476"]];
  earn.forEach((r, i) => { T(g, r[0], 34, y + 38 + i * 30, `400 13px ${F}`, "#1B2433"); T(g, r[1], 246, y + 38 + i * 30, `400 13px ${MONO}`, "#1B2433", "right"); });
  ded.forEach((r, i) => { T(g, r[0], 272, y + 38 + i * 30, `400 13px ${F}`, "#1B2433"); T(g, r[1], W - 34, y + 38 + i * 30, `400 13px ${MONO}`, "#1B2433", "right"); });
  y += 140; L(g, 24, y, W - 24, y, "#1B2433", 1.2);
  T(g, "Gross", 34, y + 26, `700 13px ${F}`, "#1B2433"); T(g, "62,400", 246, y + 26, `700 13px ${MONO}`, "#1B2433", "right");
  T(g, "Total deductions", 272, y + 26, `700 13px ${F}`, "#1B2433"); T(g, "8,220", W - 34, y + 26, `700 13px ${MONO}`, "#1B2433", "right");
  rr(g, 24, y + 52, W - 48, 64, 10); g.fillStyle = "#DDEFE7"; g.fill();
  T(g, "Net pay", 44, y + 92, `700 16px ${F}`, "#0E6B4D"); T(g, "₹54,180", W - 44, y + 93, `700 22px ${MONO}`, "#0E6B4D", "right");
  moduleTag(g, H, "Payroll");
}

function form(title, sub, fields, footer, module) {
  return (g, W, H) => {
    g.fillStyle = "#FDFDFB"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#2B2B2B"; g.lineWidth = 2; g.strokeRect(22, 22, W - 44, H - 44);
    T(g, title, W / 2, 62, `700 17px ${SERIF}`, "#1A1A1A", "center"); T(g, sub, W / 2, 84, `400 12.5px ${SERIF}`, "#444", "center");
    L(g, 22, 102, W - 22, 102, "#2B2B2B", 1.5);
    let y = 102;
    fields.forEach(row => {
      const h = row.h || 62, wsum = row.f.reduce((s, f) => s + f[2], 0); let x = 22;
      row.f.forEach((f, i) => { const w = (W - 44) * f[2] / wsum; if (i) L(g, x, y, x, y + h, "#2B2B2B", 1); T(g, f[0], x + 8, y + 18, `400 10.5px ${F}`, "#555"); T(g, f[1], x + 8, y + 44, `${f[3] || 600} 14px ${f[4] || MONO}`, "#141414"); x += w; });
      y += h; L(g, 22, y, W - 22, y, "#2B2B2B", 1);
    });
    T(g, footer, 34, H - 44, `400 11.5px ${SERIF}`, "#444");
    if (module) moduleTag(g, H - 30, module);
  };
}

function courier(g, W, H) {
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#E4572E"; g.fillRect(0, 0, W, 70); T(g, "SWIFTLINE", 30, 46, `800 26px ${F}`, "#FFFFFF"); T(g, "COURIER", 196, 46, `400 26px ${F}`, "#FFE3D8");
  let x = 40; for (let i = 0; i < 64; i++) { const w = [2, 3, 1, 4][(i * 13) % 4]; g.fillStyle = "#111"; g.fillRect(x, 100, w, 92); x += w + [2, 3, 2, 1][(i * 7) % 4]; if (x > W - 40) break; }
  T(g, "AWB 7810 4472 0918", W / 2, 222, `400 18px ${MONO}`, "#111", "center");
  const blk = (t, a, b, c, y) => { T(g, t, 34, y, `600 11.5px ${F}`, "#888"); T(g, a, 34, y + 24, `700 16px ${F}`, "#111"); T(g, b, 34, y + 46, `400 13px ${F}`, "#444"); T(g, c, 34, y + 66, `400 13px ${F}`, "#444"); };
  blk("FROM", "Kavya Organics", "Plot 18, Okhla Industrial Area Ph II", "New Delhi 110 020", 270);
  blk("TO", "Hotel Sahyadri (Accounts)", "FC Road, Shivajinagar", "Pune 411 005", 372);
  L(g, 24, 470, W - 24, 470, "#DDD", 1.5);
  [["Weight", "0.8 kg"], ["Pieces", "1"], ["Mode", "Air"], ["Charges", "180.00"]].forEach((r, i) => { const xx = 34 + i * 116; T(g, r[0], xx, 502, `400 11.5px ${F}`, "#888"); T(g, r[1], xx, 526, `700 15px ${MONO}`, "#111"); });
  T(g, "Booked 21-08-2026 15:42", 34, H - 52, `400 12px ${MONO}`, "#666");
  crease(g, W, H, 250);
}

function card(g, W, H) {
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
  rr(g, 30, 30, 120, 76, 10); g.fillStyle = "#2E3B4E"; g.fill(); g.fillStyle = "#D6B25E"; g.fillRect(48, 56, 26, 20);
  T(g, "Corporate card statement", 170, 58, `700 18px ${F}`, "#1B2433"); T(g, "Card ending 4417  August 2026", 170, 82, `400 13px ${MONO}`, "#69707E");
  let y = 152; L(g, 30, y - 22, W - 30, y - 22, "#1B2433", 1.5);
  [["02-08", "Cloud hosting", "3,120"], ["09-08", "Airline ticket DEL-PNQ", "8,420"], ["12-08", "Office supplies", "1,860"], ["20-08", "Software licence", "6,999"], ["23-08", "Hotel Sahyadri, Pune", "10,752"], ["27-08", "Courier charges", "180"], ["29-08", "Team lunch", "2,340"]].forEach(r => {
    T(g, r[0], 30, y, `400 12.5px ${MONO}`, "#69707E"); T(g, r[1], 100, y, `400 14px ${F}`, "#1B2433"); T(g, r[2], W - 30, y, `400 14px ${MONO}`, "#1B2433", "right"); L(g, 30, y + 14, W - 30, y + 14, "rgba(20,25,35,.08)"); y += 42; });
  T(g, "Amount due", 30, y + 18, `700 15px ${F}`, "#1B2433"); T(g, "33,671", W - 30, y + 18, `700 17px ${MONO}`, "#1B2433", "right"); dbl(g, W - 140, W - 30, y + 28, "#1B2433");
  T(g, "Pay by 15 September 2026", 30, H - 46, `400 12.5px ${F}`, "#69707E");
}

function salaryJournal(g, W, H) {
  g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, W, H);
  T(g, "Salary journal", 34, 64, `700 24px ${F}`, "#12284A"); T(g, "September 2026  JV/PAY/09", 34, 90, `400 13px ${MONO}`, "#69707E");
  let y = 140; g.fillStyle = "rgba(18,40,74,.06)"; g.fillRect(24, y - 20, W - 48, 30);
  T(g, "Ledger", 34, y, `600 12px ${F}`, "#1B2433"); T(g, "Dr", 368, y, `600 12px ${F}`, "#1B2433", "right"); T(g, "Cr", W - 34, y, `600 12px ${F}`, "#1B2433", "right");
  [["Salaries and wages", "4,74,000", ""], ["To Provident fund payable", "", "28,440"], ["To TDS on salaries payable", "", "33,260"], ["To Salaries payable", "", "4,12,300"]].forEach((r, i) => {
    y += 44; T(g, r[0], i ? 54 : 34, y, `400 14px ${F}`, "#1B2433"); T(g, r[1], 368, y, `400 14px ${MONO}`, "#1B2433", "right"); T(g, r[2], W - 34, y, `400 14px ${MONO}`, "#1B2433", "right"); });
  y += 30; L(g, 24, y, W - 24, y, "#1B2433", 1.3); y += 26;
  T(g, "Total", 34, y, `700 14px ${F}`, "#1B2433"); T(g, "4,74,000", 368, y, `700 14px ${MONO}`, "#1B2433", "right"); T(g, "4,74,000", W - 34, y, `700 14px ${MONO}`, "#1B2433", "right");
  dbl(g, 290, 370, y + 10, "#1B2433"); dbl(g, W - 112, W - 32, y + 10, "#1B2433");
  T(g, "42 employees  PF at 12% of basic  TDS as per declarations", 34, y + 60, `400 12px ${F}`, "#69707E");
  moduleTag(g, H, "Payroll");
}

export const DESIGNS = [
  inv({ acc: "#B4532A", ini: "SP", name: "Sharma Packaging", addr: "B-41, Naraina Industrial Area, Delhi", gstin: "07AAKFS4821M1Z3", title: "TAX INVOICE", no: "SP/26-27/0418", date: "12 Aug 2026", to: "Kavya Organics", toAddr: "Okhla Industrial Area Ph II, New Delhi",
    rows: [["Corrugated boxes, 5-ply", "2,000 nos at 50.00", "4819", "1,00,000.00"]], tax: [["CGST 9%", "9,000.00"], ["SGST 9%", "9,000.00"]], total: "1,18,000.00", words: "Rupees one lakh eighteen thousand only", note: "Bank: A/c 50200011223344  IFSC HDFC0000123", crease: 410 }),
  inv({ acc: "#1F5FA8", logo: "circle", ini: "PR", name: "Patel Roadways", addr: "Transport Nagar, Pune", gstin: "27AADFP5512K1ZQ", title: "FREIGHT INVOICE", no: "PR/2026/1187", date: "14 Aug 2026", to: "Kavya Organics", toAddr: "Okhla Industrial Area Ph II, New Delhi", codeLabel: "SAC",
    rows: [["Freight, Delhi to Pune", "LR 55120, 1 truck, 9 MT", "9965", "18,500.00"], ["Loading and unloading", "", "9967", "1,200.00"]], tax: [["IGST 12%", "2,364.00"]], total: "22,064.00", words: "Rupees twenty-two thousand sixty-four only" }),
  inv({ acc: "#8C2F4B", paper: "#F7DEE4", ink: "#4E1B2C", mute: "#7D5562", ini: "MT", logo: "diamond", name: "Mehta Traders", addr: "Chandni Chowk, Delhi", gstin: "07AAPFM7781H1Z9", title: "CREDIT NOTE", no: "CN/26-27/112", date: "19 Aug 2026", to: "Kavya Organics", toAddr: "Against invoice MT/26-27/2214", head: "rgba(140,47,75,.10)",
    rows: [["Return of damaged stock", "Glass bottles 1 L, 120 nos", "7010", "4,200.00"]], tax: [["CGST 6%", "252.00"], ["SGST 6%", "252.00"]], total: "4,704.00", words: "Duplicate copy for the recipient" }),
  inv({ acc: "#11805C", band: true, ini: "KO", name: "Kavya Organics", addr: "Okhla Industrial Area Ph II, New Delhi", gstin: "07AAJCK3310R1Z2", title: "TAX INVOICE", no: "KO/26-27/0142", date: "22 Aug 2026", to: "Krishna Foods", toAddr: "Sector 63, Noida", module: "Sales",
    rows: [["Cold-pressed groundnut oil 5 L", "100 cans at 500.00", "1508", "50,000.00"]], tax: [["IGST 5%", "2,500.00"]], total: "52,500.00", words: "Pay by UPI using the QR on page 2" }),
  inv({ acc: "#7A5A00", paper: "#FAF0C8", ink: "#3A2E05", mute: "#6E6236", ini: "KO", name: "Kavya Organics", addr: "Okhla Industrial Area Ph II, New Delhi", title: "PURCHASE ORDER", no: "PO/26-27/0931", date: "05 Aug 2026", toLabel: "Supplier", to: "Sharma Packaging", toAddr: "Naraina Industrial Area, Delhi", head: "rgba(122,90,0,.10)", module: "Purchases",
    rows: [["Corrugated boxes, 5-ply", "2,000 nos at 50.00", "4819", "1,00,000.00"]], tax: [["GST 18%", "18,000.00"]], total: "1,18,000.00", words: "Deliver by 12 August 2026" }),
  inv({ acc: "#3E3A36", logo: "circle", ini: "GE", nameFont: SERIF, name: "Gupta Estates", addr: "Okhla Phase II, New Delhi", gstin: "07AAHFG2219B1ZK", title: "RENT INVOICE", no: "GE/RENT/10", date: "01 Oct 2026", to: "Kavya Organics", toAddr: "Plot 18, Okhla Industrial Area Ph II", codeLabel: "SAC",
    rows: [["Rent for October 2026", "Ground and first floor, 4,200 sq ft", "9972", "85,000.00"]], tax: [["CGST 9%", "7,650.00"], ["SGST 9%", "7,650.00"]], total: "1,00,300.00", note: "TDS under section 194-I to be deducted at 10%", crease: 360 }),
  inv({ acc: "#6C4A2E", logo: "diamond", ini: "HS", nameFont: SERIF, name: "Hotel Sahyadri", addr: "FC Road, Pune", gstin: "27AAECH4410L1ZD", title: "GUEST FOLIO", no: "Folio 22871", date: "23 Aug 2026", toLabel: "Guest", to: "Mr A. Mehra, Kavya Organics", toAddr: "Room 412, 21 to 23 Aug 2026", codeLabel: "SAC",
    rows: [["Room, 2 nights at 4,800.00", "", "9963", "9,600.00"], ["Breakfast", "", "9963", "0.00"]], tax: [["CGST 6%", "576.00"], ["SGST 6%", "576.00"]], total: "10,752.00", words: "Settled by corporate card 4417" }),
  receipt,
  bank,
  excel,
  payslip,
  form("SHIPPING BILL FOR EXPORT", "Under section 50 of the Customs Act, 1962", [
    { f: [["Port code", "INNSA1", 1], ["SB number", "4471209", 1], ["Date", "21-08-2026", 1]] },
    { f: [["Exporter", "Kavya Organics, New Delhi", 2, 600, "'Host Grotesk', Arial, sans-serif"], ["IEC", "0516XXXXXX", 1]] },
    { f: [["Consignee", "Al Noor Trading LLC, Dubai", 2, 600, "'Host Grotesk', Arial, sans-serif"], ["Country", "UAE", 1]] },
    { f: [["Goods", "Cold-pressed oils, 1,840 cans", 2, 600, "'Host Grotesk', Arial, sans-serif"], ["HS code", "15089099", 1]] },
    { f: [["Invoice", "KO/EXP/014", 1], ["FOB value", "USD 11,600", 1], ["Exchange rate", "83.20", 1]] },
    { f: [["FOB in INR", "9,65,120.00", 1], ["Drawback", "Nil", 1], ["RoDTEP", "Claimed", 1]] }], "Let export order given on 22-08-2026", "Import / Export"),
  form("BILL OF ENTRY FOR HOME CONSUMPTION", "Under section 46 of the Customs Act, 1962", [
    { f: [["Port", "ICD Tughlakabad", 1, 600, "'Host Grotesk', Arial, sans-serif"], ["BE number", "6620418", 1], ["Date", "17-08-2026", 1]] },
    { f: [["Importer", "Kavya Organics, New Delhi", 2, 600, "'Host Grotesk', Arial, sans-serif"], ["IEC", "0516XXXXXX", 1]] },
    { f: [["Supplier", "Hamburg Press GmbH, Germany", 2, 600, "'Host Grotesk', Arial, sans-serif"], ["Goods", "Oil expeller", 1, 600, "'Host Grotesk', Arial, sans-serif"]] },
    { f: [["Assessable value", "3,42,000.00", 1], ["BCD 7.5%", "25,650.00", 1]] },
    { f: [["SWS 10%", "2,565.00", 1], ["IGST 18%", "66,177.00", 1]] },
    { f: [["Total duty", "94,392.00", 1], ["Challan", "Paid 18-08-2026", 1]] }], "Out of charge given on 19-08-2026", "Import / Export"),
  courier,
  card,
  salaryJournal];

/* which designs a person is most likely to need to check: photos, carbon copies, handwritten folios */
export const AMBER_DESIGNS = [7, 6, 13, 2, 12, 4];

export function drawAtlas() {
  const c = document.createElement("canvas"); c.width = CW * ACOLS; c.height = CH * AROWS;
  const g = c.getContext("2d");
  DESIGNS.forEach((fn, i) => {
    const cell = document.createElement("canvas"); cell.width = CW; cell.height = CH;
    const cg = cell.getContext("2d"); fn(cg, CW, CH); if (i !== 7) edge(cg, CW, CH); grain(cg, CW, CH, 10, 977 + i * 131);
    g.drawImage(cell, (i % ACOLS) * CW, Math.floor(i / ACOLS) * CH);
  });
  return c;
}

/* rubber stamps: 4 x 2 cells of 256 px */
export function drawStamps() {
  const S = 256, c = document.createElement("canvas"); c.width = S * 4; c.height = S * 2; const g = c.getContext("2d");
  const ring = (x, y, col, top, big, small) => {
    g.save(); g.translate(x + S / 2, y + S / 2); g.strokeStyle = col; g.fillStyle = col;
    g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 110, 0, Math.PI * 2); g.stroke(); g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.stroke();
    g.font = `700 25px ${F}`; g.textAlign = "center"; g.fillText(top, 0, -38); g.font = `700 64px ${MONO}`; g.fillText(big, 0, 26); g.font = `700 20px ${F}`; g.fillText(small, 0, 62);
    g.restore();
  };
  const box = (x, y, col, l1, l2, tick) => {
    g.save(); g.translate(x + S / 2, y + S / 2); g.strokeStyle = col; g.fillStyle = col;
    g.lineWidth = 8; rr(g, -116, -62, 232, 124, 14); g.stroke(); g.lineWidth = 2.5; rr(g, -104, -50, 208, 100, 9); g.stroke();
    if (tick) { g.lineWidth = 12; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(-84, 0); g.lineTo(-64, 20); g.lineTo(-34, -18); g.stroke(); }
    g.textAlign = tick ? "left" : "center"; g.font = `800 25px ${F}`; g.fillText(l1, tick ? -20 : 0, -6); g.font = `700 21px ${F}`; g.fillText(l2, tick ? -20 : 0, 24);
    g.restore();
  };
  /* the reviewer's stamp: heavier, larger type, with who and when */
  const person = (x, y, col) => {
    g.save(); g.translate(x + S / 2, y + S / 2); g.strokeStyle = col; g.fillStyle = col;
    g.lineWidth = 11; rr(g, -121, -68, 242, 136, 15); g.stroke(); g.lineWidth = 3.5; rr(g, -108, -55, 216, 110, 9); g.stroke();
    g.lineWidth = 13; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(-90, -14); g.lineTo(-71, 5); g.lineTo(-44, -30); g.stroke();
    g.textAlign = "left"; let fs = 27; g.font = `800 ${fs}px ${F}`;
    while (fs > 14 && Math.max(g.measureText("CHECKED BY").width, g.measureText("A PERSON").width) > 126) { fs -= 1; g.font = `800 ${fs}px ${F}`; }
    g.fillText("CHECKED BY", -34, -16); g.fillText("A PERSON", -34, 13);
    g.fillRect(-92, 22, 184, 3); g.font = `700 16px ${MONO}`; g.textAlign = "center"; g.fillText("R. IYER  18 AUG 2026", 0, 45);
    g.restore();
  };
  const G = "#0E7A55", A = "#B9760F", N = "#12284A";
  ring(0, 0, G, "READ", "0.99", "TRUST"); ring(S, 0, G, "READ", "0.98", "TRUST"); ring(S * 2, 0, G, "READ", "0.97", "TRUST");
  ring(S * 3, 0, A, "TO A PERSON", "0.84", "TRUST"); ring(0, S, A, "TO A PERSON", "0.91", "TRUST");
  box(S, S, N, "RULES", "PASSED", true); person(S * 2, S, "#0B6E4C"); box(S * 3, S, N, "POSTED", "TO LEDGER", false);
  /* worn rubber: knock random flecks out of the ink (lighter on the reviewer's stamp, which is freshly inked) */
  let s = 12345; g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < 2600; i++) { s = (s * 1664525 + 1013904223) >>> 0; const x = (s % 1024); s = (s * 1664525 + 1013904223) >>> 0; const y = (s % 512); s = (s * 1664525 + 1013904223) >>> 0;
    const fresh = x >= S * 2 && x < S * 3 && y >= S;
    if (fresh && (s % 3)) continue;
    g.globalAlpha = .35 + (s % 100) / 160; g.beginPath(); g.arc(x, y, 1 + (s % 3), 0, Math.PI * 2); g.fill(); }
  g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  return c;
}

/* a signature: red = ink, green = when along the stroke the pen reaches it (0..1) */
export function drawSignature() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 160; const g = c.getContext("2d");
  /* written left to right: green rises with x, so the pen reveals the name as it moves */
  const gr = g.createLinearGradient(30, 0, 490, 0); gr.addColorStop(0, "rgb(255,0,0)"); gr.addColorStop(1, "rgb(255,255,0)");
  g.fillStyle = gr; g.strokeStyle = gr; g.font = "112px 'Mrs Saint Delafield', 'Brush Script MT', cursive"; g.textBaseline = "alphabetic";
  g.fillText("R. Iyer", 40, 118); g.lineWidth = 4; g.lineCap = "round"; g.beginPath(); g.moveTo(70, 136); g.bezierCurveTo(200, 128, 330, 150, 470, 124); g.stroke();
  return c;
}
export function drawSignatureOld() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 160; const g = c.getContext("2d");
  g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 5;
  const pts = [];
  for (let i = 0; i <= 600; i++) { const t = i / 600; const loops = 7.5;
    const x = 26 + 400 * t + 22 * Math.sin(t * Math.PI * 2 * loops) * (1 - .4 * t);
    const env = .55 + .45 * Math.sin(t * Math.PI * 1.3 + .4);
    const y = 86 - 34 * Math.sin(t * Math.PI * 2 * loops + 1.2) * env - 18 * Math.sin(t * Math.PI) + 10 * t;
    pts.push([x, y, t * .84]); }
  for (let i = 0; i <= 120; i++) { const t = i / 120; pts.push([60 + 420 * t, 132 - 14 * Math.sin(t * Math.PI) + 6 * t, .84 + .16 * t]); }
  for (let i = 1; i < pts.length; i++) {
    if (i === 601) continue;
    const a = pts[i - 1], b = pts[i]; g.strokeStyle = `rgb(255,${Math.round(b[2] * 255)},0)`; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
  return c;
}

/* ---------- the ledger book ---------- */
const PAPER = "#FBF9F3", NAVY = "#12284A", INK = "#1B2433", MUTE = "#5A6373", GREEN = "#11805C";
export function drawCover(w = 1024, h = 1380) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
  g.fillStyle = NAVY; g.fillRect(0, 0, w, h);
  let s = 99; for (let i = 0; i < 9000; i++) { s = (s * 1664525 + 1013904223) >>> 0; const x = s % w; s = (s * 1664525 + 1013904223) >>> 0; const y = s % h;
    g.fillStyle = (s & 1) ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.08)"; g.fillRect(x, y, 3, 1); }
  for (let y = 0; y < h; y += 4) { g.fillStyle = "rgba(0,0,0,.05)"; g.fillRect(0, y, w, 1); }
  g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 4; g.strokeRect(56, 56, w - 112, h - 112); g.strokeStyle = "rgba(255,255,255,.08)"; g.lineWidth = 2; g.strokeRect(60, 60, w - 120, h - 120);
  g.fillStyle = "rgba(233,227,210,.92)"; g.textAlign = "center";
  g.font = `600 44px ${F}`; g.fillText("Books of account", w / 2, h - 300);
  g.font = `400 34px ${F}`; g.fillText("Kavya Organics", w / 2, h - 240); g.fillText("August 2026", w / 2, h - 192);
  g.font = `400 26px ${MONO}`; g.fillStyle = "rgba(233,227,210,.6)"; g.fillText("KEPT BY FINOVEDA", w / 2, h - 120);
  return c;
}
export function drawFoil(size = 512) {
  const c = document.createElement("canvas"); c.width = size; c.height = size; const g = c.getContext("2d");
  g.fillStyle = "#000"; g.fillRect(0, 0, size, size); g.save(); const k = size / 100; g.translate(size * .045, size * .02); g.scale(k, k); g.translate(0, -7); g.fillStyle = "#fff"; g.fill(new Path2D(MARK)); g.restore();
  return c;
}
export function drawEndpaper(w = 512, h = 690) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
  g.fillStyle = "#1B3560"; g.fillRect(0, 0, w, h); const p = new Path2D(MARK);
  for (let y = 18; y < h; y += 56) for (let x = ((y / 56) % 2) * 28 + 14; x < w; x += 56) { g.save(); g.translate(x, y); g.scale(.22, .22); g.translate(0, -7); g.fillStyle = "rgba(70,214,160,.13)"; g.fill(p); g.restore(); }
  return c;
}
export function drawEdges(w = 256, h = 64) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
  g.fillStyle = "#F1EDE2"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 2) { g.fillStyle = y % 4 ? "rgba(120,110,90,.18)" : "rgba(255,255,255,.4)"; g.fillRect(0, y, w, 1); }
  return c;
}
function page(w, h, paint, transparent) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
  if (!transparent) { g.fillStyle = PAPER; g.fillRect(0, 0, w, h); }
  paint(g, w, h); return c;
}
/* the journal page is ruled and headed in advance; its lines are written as the vouchers land */
export const JROWS = 14, JROW0 = 248, JROWH = 46;
export function drawJournal() {
  return page(1024, 1380, (g, w, h) => {
    g.fillStyle = "rgba(48,96,170,.16)"; for (let y = 210; y < h - 60; y += 46) g.fillRect(40, y, w - 80, 2);
    g.fillStyle = "rgba(190,40,40,.38)"; [150, 182, 690, 860].forEach(x => g.fillRect(x, 150, 2, h - 210));
    T(g, "Journal", 60, 92, `700 54px ${F}`, NAVY); T(g, "August 2026", w - 60, 92, `400 32px ${F}`, MUTE, "right");
    [["Date", 60], ["Particulars", 200]].forEach(r => T(g, r[0], r[1], 186, `600 24px ${F}`, MUTE)); T(g, "Dr", 840, 186, `600 24px ${F}`, MUTE, "right"); T(g, "Cr", w - 60, 186, `600 24px ${F}`, MUTE, "right");
  });
}
export function drawJournalInk() {
  return page(1024, 1380, (g, w) => {
    const rows = [["12-08", "Packing material", "1,00,000", ""], ["", "Input CGST", "9,000", ""], ["", "Input SGST", "9,000", ""], ["", "    To Sharma Packaging", "", "1,18,000"], ["14-08", "Freight inward", "19,700", ""], ["", "Input IGST", "2,364", ""], ["", "    To Patel Roadways", "", "22,064"], ["18-08", "Conveyance", "640", ""], ["", "    To Bank", "", "640"], ["22-08", "Krishna Foods", "52,500", ""], ["", "    To Sales", "", "50,000"], ["", "    To Output IGST", "", "2,500"], ["28-08", "Salaries and wages", "4,74,000", ""], ["", "    To Salaries payable", "", "4,12,300"]];
    rows.forEach((r, i) => { const y = JROW0 + i * JROWH; T(g, r[0], 56, y, `400 25px ${MONO}`, MUTE); T(g, r[1], 198, y, `500 31px ${F}`, INK); T(g, r[2], 846, y, `400 28px ${MONO}`, INK, "right"); T(g, r[3], w - 50, y, `400 28px ${MONO}`, INK, "right");
      /* matched: a small green tick in the margin once the line is reconciled */
      g.strokeStyle = GREEN; g.lineWidth = 3.4; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(157, y - 10); g.lineTo(164, y - 3); g.lineTo(177, y - 19); g.stroke(); });
  }, true);
}
export function drawMIS() {
  return page(1024, 1380, (g, w, h) => {
    T(g, "MIS, August 2026", 64, 108, `700 56px ${F}`, NAVY); T(g, "Kavya Organics (sample)", 64, 154, `400 28px ${F}`, MUTE);
    const k = [["Revenue", "₹48.6 L", "+12% on July"], ["Gross margin", "38.2%", "+1.4 points"], ["Cash in bank", "₹12.4 L", "After GST paid"], ["Receivable days", "41", "3 days faster"]];
    k.forEach((r, i) => { const x = 64 + (i % 2) * 460, y = 230 + Math.floor(i / 2) * 190; g.fillStyle = "rgba(18,40,74,.05)"; rr(g, x, y, 430, 160, 18); g.fill();
      T(g, r[0], x + 28, y + 46, `500 26px ${F}`, MUTE); T(g, r[1], x + 28, y + 108, `700 58px ${F}`, NAVY); T(g, r[2], x + 28, y + 142, `600 22px ${F}`, GREEN); });
    T(g, "Revenue and expenses, March to August", 64, 660, `600 28px ${F}`, NAVY);
    const rev = [.58, .63, .60, .72, .80, .94], exp = [.44, .47, .49, .52, .54, .57], base = 1080, top = 700, bw = 54;
    g.fillStyle = "rgba(90,99,115,.25)"; g.fillRect(64, base, w - 128, 2);
    ["Mar", "Apr", "May", "Jun", "Jul", "Aug"].forEach((m, i) => { const x = 96 + i * 146;
      g.fillStyle = i === 5 ? GREEN : NAVY; g.fillRect(x, base - rev[i] * (base - top), bw, rev[i] * (base - top));
      g.fillStyle = "#9FD9C2"; g.fillRect(x + bw + 6, base - exp[i] * (base - top), bw, exp[i] * (base - top));
      T(g, m, x + bw + 3, base + 40, `500 24px ${F}`, MUTE, "center"); });
    T(g, "For reference purpose only. No assurance has been placed on these financial statements.", 64, h - 92, `italic 400 22px ${F}`, MUTE);
  }, true);
}
export function drawBS() {
  return page(1024, 1380, (g, w, h) => {
    T(g, "Balance sheet", 64, 108, `700 56px ${F}`, NAVY); T(g, "as at 31 August 2026", 64, 154, `400 28px ${F}`, MUTE); T(g, "₹ lakh", w - 64, 154, `400 26px ${F}`, MUTE, "right");
    let y = 236;
    const sec = (title, rows, total) => {
      T(g, title, 64, y, `700 30px ${F}`, NAVY); y += 52;
      rows.forEach(r => { T(g, r[0], 92, y, `400 28px ${F}`, INK); T(g, r[1], w - 64, y, `400 28px ${MONO}`, INK, "right"); g.fillStyle = "rgba(20,25,35,.08)"; g.fillRect(64, y + 16, w - 128, 2); y += 52; });
      g.fillStyle = INK; g.fillRect(w - 260, y - 22, 196, 3); T(g, "Total", 92, y + 16, `700 28px ${F}`, INK); T(g, total, w - 64, y + 16, `700 30px ${MONO}`, INK, "right");
      g.fillRect(w - 260, y + 32, 196, 3); g.fillRect(w - 260, y + 40, 196, 3); y += 108;
    };
    sec("Equity and liabilities", [["Share capital", "25.00"], ["Reserves and surplus", "61.40"], ["Borrowings", "18.00"], ["Trade payables", "22.60"], ["Other current liabilities", "9.80"]], "136.80");
    sec("Assets", [["Property, plant and equipment", "41.20"], ["Inventories", "28.90"], ["Trade receivables", "44.30"], ["Cash and bank", "12.40"], ["Other current assets", "10.00"]], "136.80");
    T(g, "Kavya Organics (sample)", 64, h - 136, `400 24px ${F}`, MUTE);
    T(g, "For reference purpose only. No assurance has been placed on these financial statements.", 64, h - 92, `italic 400 22px ${F}`, MUTE);
  }, true);
}
export function drawBlank() { return page(256, 344, () => {}); }
export function drawLabels(w, h, lines, rules) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d");
  g.font = `600 ${Math.round(h / 58)}px ${F}`; g.fillStyle = "rgba(159,217,194,.95)";
  let s = 777;
  rules.forEach((r, i) => { const li = Math.round((i + .5) * lines / rules.length); const y = (li / (lines - 1)) * h - h * .006;
    s = (s * 1664525 + 1013904223) >>> 0; const x = w * (.08 + (s % 1000) / 1000 * .62); g.fillText(r, x, Math.max(h * .02, Math.min(h * .985, y))); });
  return c;
}
