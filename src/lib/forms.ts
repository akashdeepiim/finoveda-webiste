"use server";
import { z } from "zod";
import { anon } from "./supabase";
import { type FormState, submitSimple, store, flat, NOTICE, normPhone, email, name, phoneReq, PHONE } from "./forms-core";
import { bands, cleanAnswers } from "./hc-engine";
import { BOT_MESSAGE, passesTurnstile } from "./turnstile";

export async function contactAction(_prev: FormState, fd: FormData) { return submitSimple(fd.get("mode") === "call" ? "callback" : "contact", fd); }
export async function partnerAction(_prev: FormState, fd: FormData) { return submitSimple("partner", fd); }
export async function newsletterAction(_prev: FormState, fd: FormData) { return submitSimple("newsletter", fd); }

/** Job applications: the CV goes to the private "applications" bucket in Mumbai, never stored with the web host. */
export async function applicationAction(_prev: FormState, fd: FormData): Promise<FormState> {
  if (String(fd.get("website") || "")) return { ok: true, ref: "OK" };
  // the bot check runs before anything is uploaded
  if (!(await passesTurnstile(fd.get("cf-turnstile-response")))) return { ok: false, error: BOT_MESSAGE };
  const cv = fd.get("cv");
  let cvPath = "";
  if (cv && typeof cv !== "string" && cv.size > 0) {
    const okType = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(cv.type);
    if (!okType) return { ok: false, fields: { cv: "Attach a PDF or Word file" }, error: "Please check the highlighted fields." };
    if (cv.size > 4 * 1024 * 1024) return { ok: false, fields: { cv: "The file is over 4 MB; please attach a smaller one" }, error: "Please check the highlighted fields." };
    const db = anon();
    if (db) {
      const ext = cv.type === "application/pdf" ? "pdf" : cv.type === "application/msword" ? "doc" : "docx";
      cvPath = `cv/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
      const { error } = await db.storage.from("applications").upload(cvPath, cv, { contentType: cv.type, upsert: false });
      if (error) cvPath = "";
    }
  }
  return submitSimple("application", fd, cvPath ? { cv: cvPath } : {}, true);
}

/** Health Check: the answers, the bands worked out again here from them, and the consent given on the form (W-02, section 3). */
export async function healthCheckAction(payload: { name: string; company: string; email: string; mobile: string; country: string; answers: Record<string, unknown>; consent: boolean; contact: boolean; bot?: string }): Promise<FormState & { bands?: ReturnType<typeof bands> }> {
  const values = { name: String(payload.name || ""), company: String(payload.company || ""), email: String(payload.email || ""), mobile: String(payload.mobile || ""), country: String(payload.country || "") };
  const mobile = payload.contact ? phoneReq : z.string().trim().refine(v => !v || PHONE.test(v.replace(/[\s\-().]/g, "")), "Enter a 10-digit mobile, or + and the country code");
  const p = z.object({ name, company: z.string().trim().min(1, "Enter your business name").max(160), email, mobile, country: z.string().trim().min(2, "Choose a country").max(60), consent: z.literal(true, { message: "Tick the box to agree" }) }).safeParse(payload);
  if (!p.success) return { ok: false, fields: flat(p.error), error: "Please check the highlighted fields.", values };
  const answers = cleanAnswers(payload.answers || {});
  if (!answers.type) return { ok: false, error: "Some answers are missing. Please go back and answer each question." };
  if (!(await passesTurnstile(payload.bot))) return { ok: false, error: BOT_MESSAGE, values };
  const result = bands(answers);
  const res = await store("health_check", { company: p.data.company, country: p.data.country, answers, result, contact_me: !!payload.contact },
    { name: p.data.name, email: p.data.email, phone: p.data.mobile ? normPhone(p.data.mobile) : "" },
    { purpose: "health_check", given: true, contact_opt_in: !!payload.contact, notice: NOTICE.notice, at: NOTICE.at() });
  return res.ok ? { ...res, bands: result } : { ...res, values };
}

/** Order requests: nothing is charged; the team emails a payment link. */
export async function orderAction(payload: { name: string; email: string; phone: string; gstin?: string; address: string; state: string; items: { type: string; id: string }[]; terms: boolean; bot?: string }): Promise<FormState> {
  const p = z.object({ name, email, phone: phoneReq, gstin: z.string().trim().toUpperCase().refine(v => !v || /^[0-9A-Z]{15}$/.test(v), "Enter a 15-character GSTIN").optional(), address: z.string().trim().min(8, "Enter the billing address").max(400), state: z.string().trim().min(2, "Choose the state").max(60), terms: z.literal(true, { message: "Tick the box to confirm" }) }).safeParse(payload);
  if (!p.success) return { ok: false, fields: flat(p.error), error: "Please check the highlighted fields." };
  const { priceCart } = await import("./store");
  const lines = priceCart(payload.items);
  if (!lines.length) return { ok: false, error: "Your cart is empty." };
  if (!(await passesTurnstile(payload.bot))) return { ok: false, error: BOT_MESSAGE };
  const total = lines.reduce((s, l) => s + l.price, 0);
  return store("order", { items: lines, total, gstin: p.data.gstin || "", address: p.data.address, state: p.data.state }, { name: p.data.name, email: p.data.email, phone: normPhone(p.data.phone) }, { basis: "legitimate use, s.7(a)", terms: "W-01, W-05, W-06 v1.0", notice: NOTICE.notice, at: NOTICE.at() });
}
