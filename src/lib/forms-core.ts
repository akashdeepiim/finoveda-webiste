import "server-only";
import { headers } from "next/headers";
import { createHash } from "node:crypto";
import { z } from "zod";
import { anon } from "./supabase";
import { sendMail } from "./mail";
import { getSettings } from "./settings";
import { SERVICES } from "./content";
import { BOT_MESSAGE, passesTurnstile } from "./turnstile";
import { clientIp } from "./ip";

export type FormState = { ok: boolean; ref?: string; error?: string; fields?: Record<string, string>; saved?: boolean; values?: Record<string, string> };

export const PHONE = /^(\+\d{8,15}|(\+?91|0)?[6-9]\d{9})$/;
export const normPhone = (v: string) => { let s = String(v || "").replace(/[\s\-().]/g, ""); if (s.startsWith("+")) return /^\+\d{8,15}$/.test(s) ? s : ""; s = s.replace(/^0(?=\d{10}$)/, "").replace(/^91(?=\d{10}$)/, ""); return /^[6-9]\d{9}$/.test(s) ? "+91" + s : ""; };
export const email = z.string().trim().toLowerCase().email("Enter an email address like name@company.com").max(254);
export const name = z.string().trim().min(2, "Enter your name").max(120);
export const phoneReq = z.string().trim().refine(v => PHONE.test(v.replace(/[\s\-().]/g, "")), "Enter a 10-digit mobile, or + and the country code");
const phoneOpt = z.string().trim().refine(v => !v || PHONE.test(v.replace(/[\s\-().]/g, "")), "Enter a 10-digit mobile, or + and the country code");
const text = (max: number, req?: string) => req ? z.string().trim().min(1, req).max(max) : z.string().trim().max(max).optional().default("");
const yes = (msg: string) => z.literal("on", { message: msg });

const SCHEMAS = {
  contact: z.object({ name, company: text(160), email, phone: phoneOpt, topic: text(80, "Choose what it is about"), message: text(4000, "Write your message"), when: text(200), service: text(40) }),
  callback: z.object({ name, company: text(160), email, phone: phoneReq, topic: text(80), message: text(4000), when: text(200, "Tell us which days and times suit you"), service: text(40) }),
  partner: z.object({ firm: text(160, "Enter the firm's name"), type: text(60, "Choose the type"), reg: text(60, "Enter the FRN or registration number"), name, email, phone: phoneReq, city: text(80, "Enter the city"), areas: text(2000, "Tell us the work you would sign or appear for") }),
  newsletter: z.object({ email, consent: yes("Tick the box to agree") }),
  application: z.object({ name, email, phone: phoneReq, city: text(80), role: text(120, "Choose an area"), experience: text(40, "Choose your experience"), qualification: text(160), note: text(3000), age: yes("You need to be 18 or older to apply"), consent: yes("Tick the box to agree") }),
} as const;

const LABEL: Record<string, string> = { contact: "Website enquiry", callback: "Call request", partner: "Professional firm registration", newsletter: "Newsletter sign-up", application: "Job application", health_check: "Health Check", order: "Order request" };

async function ipHash() {
  const h = await headers();
  const ip = clientIp(h);
  return createHash("sha256").update((process.env.IP_HASH_SALT || "fv") + ip).digest("hex").slice(0, 32);
}

export function flat(err: z.ZodError) { const out: Record<string, string> = {}; for (const i of err.issues) { const k = String(i.path[0] ?? "form"); if (!out[k]) out[k] = i.message; } return out; }

/** Stores a submission in Supabase (Mumbai) through submit_form(), then emails the team. */
export async function store(kind: string, data: Record<string, unknown>, who: { name?: string; email: string; phone?: string }, consent: Record<string, unknown>): Promise<FormState> {
  const db = anon();
  if (!db) return { ok: false, error: "The form can't be sent right now. Please email info@finoveda.com instead." };
  // submit_form_v2 accepts writes only with the gate key, which only this server holds, so nobody can post straight to the database
  const { data: ref, error } = await db.rpc("submit_form_v2", { p_gate: process.env.FORM_GATE_KEY || "", p_kind: kind, p_name: who.name || "", p_email: who.email, p_phone: who.phone || "", p_data: data, p_consent: consent, p_ip_hash: await ipHash() });
  if (error) {
    if (/rate limited/.test(error.message)) return { ok: false, error: "We've had several messages from your connection in the last hour. Please try again later, or email info@finoveda.com." };
    return { ok: false, error: "That didn't go through. Please try again, or email info@finoveda.com." };
  }

  const st = await getSettings();
  const lines = Object.entries({ name: who.name, email: who.email, phone: who.phone, ...data }).filter(([, v]) => v !== undefined && v !== "").map(([k, v]) => `${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`);
  await sendMail({ to: st.mailTo, subject: `${LABEL[kind] || kind} ${ref} — ${who.name || who.email}`, text: `${LABEL[kind] || kind}, reference ${ref}\n\n${lines.join("\n")}\n\nOpen it in the back office: ${process.env.SITE_URL || "https://www.finoveda.com"}/admin/inbox`, replyTo: who.email });
  return { ok: true, ref: String(ref), saved: true };
}

export const NOTICE = { notice: "W-02 Privacy Policy v1.0", at: () => new Date().toISOString() };

export async function submitSimple(kind: keyof typeof SCHEMAS, fd: FormData, extra: Record<string, unknown> = {}, botChecked = false): Promise<FormState> {
  if (String(fd.get("website") || "")) return { ok: true, ref: "OK" }; // honeypot: bots fill every field
  const raw: Record<string, string> = {};
  fd.forEach((v, k) => { if (typeof v === "string") raw[k] = v; });
  const parsed = SCHEMAS[kind].safeParse(raw);
  const { website: _w, consent: _cn, age: _ag, ...values } = raw; // what was typed comes back, so a correction keeps the rest
  if (!parsed.success) return { ok: false, fields: flat(parsed.error), error: "Please check the highlighted fields.", values };
  if (!botChecked && !(await passesTurnstile(fd.get("cf-turnstile-response")))) return { ok: false, error: BOT_MESSAGE, values };
  const d = parsed.data as Record<string, any>;
  const phone = d.phone ? normPhone(d.phone) : "";
  const { name: nm, email: em, phone: _p, consent: _c, age: _a, ...rest } = d;
  if (rest.service && !SERVICES.some(s => s.id === rest.service)) rest.service = "";
  const consent = (kind === "newsletter" || kind === "application") ? { purpose: kind, given: true, ...{ notice: NOTICE.notice, at: NOTICE.at() } } : { basis: "legitimate use, s.7(a)", notice: NOTICE.notice, at: NOTICE.at() };
  const res = await store(kind, { ...rest, ...extra }, { name: nm, email: em, phone }, consent);
  return res.ok ? res : { ...res, values };
}

