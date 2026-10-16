"use server";
import { redirect } from "next/navigation";
import { staffClient } from "./supabase";

/* Two-step sign-in for staff: a six-digit code from an authenticator app (Google Authenticator, Microsoft Authenticator,
   1Password and the like) after the password. The database grants staff rights only to sessions that passed it. */
export type MfaState = { error?: string; factorId?: string; qr?: string; secret?: string };
const safeNext = (n: unknown) => { const s = String(n || ""); return /^\/admin(\/[a-z-]*)?$/.test(s) ? s : "/admin"; };
const codeOk = (c: unknown) => /^\d{6}$/.test(String(c || "").replace(/\s/g, ""));

/** Starts setting up an authenticator: any half-finished set-up is cleared first, then a new secret and QR code are made. */
export async function startEnrollAction(): Promise<MfaState> {
  const db = await staffClient();
  if (!db) return { error: "Two-step sign-in isn't available right now." };
  const { data: list } = await db.auth.mfa.listFactors();
  for (const f of list?.all || []) if (f.factor_type === "totp" && f.status !== "verified") await db.auth.mfa.unenroll({ factorId: f.id });
  const { data, error } = await db.auth.mfa.enroll({ factorType: "totp", issuer: "FinoVeda", friendlyName: `Authenticator ${new Date().toISOString().slice(0, 16)}` });
  if (error || !data) return { error: "Couldn't start the set-up. Refresh the page and try again." };
  return { factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret };
}

/** Confirms the first code from a newly added authenticator. */
export async function confirmEnrollAction(_p: MfaState, fd: FormData): Promise<MfaState> {
  const factorId = String(fd.get("factorId") || ""), code = String(fd.get("code") || "").replace(/\s/g, "");
  const keep = { factorId, qr: String(fd.get("qr") || ""), secret: String(fd.get("secret") || "") };
  if (!codeOk(code)) return { ...keep, error: "Enter the six-digit code from the app." };
  const db = await staffClient();
  if (!db) return { ...keep, error: "Not available right now." };
  const { error } = await db.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) return { ...keep, error: "That code didn't match. Check the time on your phone is set automatically, and try the next code." };
  redirect(safeNext(fd.get("next")));
}

/** Checks the code at each sign-in. */
export async function verifyCodeAction(_p: MfaState, fd: FormData): Promise<MfaState> {
  const code = String(fd.get("code") || "").replace(/\s/g, "");
  if (!codeOk(code)) return { error: "Enter the six-digit code from your authenticator app." };
  const db = await staffClient();
  if (!db) return { error: "Not available right now." };
  const { data: list } = await db.auth.mfa.listFactors();
  const f = (list?.totp || []).find(x => x.status === "verified");
  if (!f) return { error: "No authenticator is set up on this account. Refresh the page." };
  const { error } = await db.auth.mfa.challengeAndVerify({ factorId: f.id, code });
  if (error) return { error: "That code didn't match. Try the next code the app shows." };
  redirect(safeNext(fd.get("next")));
}
