import "server-only";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { SUPABASE_URL, SUPABASE_KEY, hasDb } from "./env";
import { SESSION_COOKIE, sessionOnly } from "./session-cookie";
export { SESSION_COOKIE };


/** Anonymous client: public reads (published posts, open jobs, settings) and the form intake function. No cookies. */
export function anon() {
  if (!hasDb()) return null;
  return createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
}

/** Signed-in staff client: row-level security decides what each level may read and change. */
export async function staffClient() {
  if (!hasDb()) return null;
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookieOptions: { name: SESSION_COOKIE, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", httpOnly: true }, // page scripts never see the session
    cookies: {
      getAll: () => store.getAll(),
      setAll: list => { try { list.forEach(({ name, value, options }) => store.set(name, value, sessionOnly(options))); } catch { /* read-only in server components; middleware refreshes */ } },
    },
  });
}

export type Staff = { id: string; email: string; name: string; role: "pending" | "assistant" | "manager" | "partner" | "itadmin"; active: boolean };
export const RIGHTS: Record<string, string[]> = {
  assistant: ["view", "status", "note", "draft"],
  manager: ["view", "status", "note", "draft", "publish", "jobs", "export", "orders"],
  partner: ["view", "status", "note", "draft", "publish", "jobs", "export", "orders", "delete", "apps"],
  itadmin: ["view", "status", "note", "draft", "publish", "jobs", "export", "orders", "delete", "apps", "team", "settings"],
};
export const ROLE_LABEL: Record<string, string> = { assistant: "Assistant", manager: "Manager", partner: "Partner", itadmin: "IT admin", pending: "Awaiting access" };
export const can = (s: Staff | null, r: string) => !!(s && s.active && RIGHTS[s.role]?.includes(r));

/** The signed-in staff member, or null. */
export async function currentStaff(): Promise<{ db: NonNullable<Awaited<ReturnType<typeof staffClient>>>; staff: Staff | null; email: string | null } | null> {
  const db = await staffClient();
  if (!db) return null;
  const { data: { user } } = await db.auth.getUser();
  if (!user) return { db, staff: null, email: null };
  // staff rights count only after two-step sign-in, here as in the database
  const { data: aal } = await db.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel !== "aal2") return { db, staff: null, email: user.email || null };
  const { data } = await db.from("staff").select("id,email,name,role,active").eq("id", user.id).maybeSingle();
  return { db, staff: (data as Staff) || null, email: user.email || null };
}
