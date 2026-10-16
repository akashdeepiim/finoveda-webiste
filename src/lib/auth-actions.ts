"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";
import { staffClient } from "./supabase";
import { SITE_URL } from "./env";

export type AuthState = { ok?: boolean; error?: string; info?: string; email?: string };
const emailS = z.string().trim().toLowerCase().email("Enter your work email");
const GENERIC = "That email and password don't match a staff account.";

async function origin() { const h = await headers(); const host = h.get("x-forwarded-host") || h.get("host"); const proto = h.get("x-forwarded-proto") || "https"; return host ? `${proto}://${host}` : SITE_URL; }

export async function signInAction(_p: AuthState, fd: FormData): Promise<AuthState> {
  const e = emailS.safeParse(fd.get("email")); const pw = String(fd.get("password") || "");
  if (!e.success || !pw) return { error: "Enter your work email and password.", email: String(fd.get("email") || "") };
  const db = await staffClient();
  if (!db) return { error: "Sign-in isn't available right now.", email: e.data };
  const { error } = await db.auth.signInWithPassword({ email: e.data, password: pw });
  if (error) return { error: /confirm/i.test(error.message) ? "Confirm your email first: open the link we sent you." : GENERIC, email: e.data };
  redirect("/mfa"); // the password is step one; the authenticator code is step two
}

export async function signUpAction(_p: AuthState, fd: FormData): Promise<AuthState> {
  const e = emailS.safeParse(fd.get("email")); const pw = String(fd.get("password") || ""); const name = String(fd.get("name") || "").trim().slice(0, 120);
  if (!e.success) return { error: "Enter your work email.", email: String(fd.get("email") || "") };
  if (name.length < 2) return { error: "Enter your name.", email: e.data };
  if (pw.length < 12) return { error: "Use a password of at least 12 characters.", email: e.data };
  const db = await staffClient();
  if (!db) return { error: "Sign-up isn't available right now.", email: e.data };
  const { error } = await db.auth.signUp({ email: e.data, password: pw, options: { data: { name }, emailRedirectTo: `${await origin()}/auth/confirm?next=/admin` } });
  if (error) return { error: "That didn't work. If you already have an account, sign in or reset your password.", email: e.data };
  return { ok: true, info: "Check your email for a link to confirm the address. Once confirmed, an IT admin sets your access level.", email: e.data };
}

export async function resetAction(_p: AuthState, fd: FormData): Promise<AuthState> {
  const e = emailS.safeParse(fd.get("email"));
  if (!e.success) return { error: "Enter your work email." };
  const db = await staffClient();
  if (db) await db.auth.resetPasswordForEmail(e.data, { redirectTo: `${await origin()}/auth/confirm?next=/admin/password` });
  return { ok: true, info: "If that email has a staff account, a reset link is on its way.", email: e.data };
}

export async function newPasswordAction(_p: AuthState, fd: FormData): Promise<AuthState> {
  const pw = String(fd.get("password") || "");
  if (pw.length < 12) return { error: "Use a password of at least 12 characters." };
  const db = await staffClient();
  if (!db) return { error: "Not available right now." };
  const { error } = await db.auth.updateUser({ password: pw });
  if (error) return { error: "That didn't work. Open the reset link again and retry." };
  return { ok: true, info: "Password changed." };
}

export async function signOutAction() {
  const db = await staffClient();
  if (db) await db.auth.signOut();
  redirect("/sign-in?as=staff");
}
