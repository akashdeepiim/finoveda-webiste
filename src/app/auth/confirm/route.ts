import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { staffClient } from "@/lib/supabase";

/* Email links (confirm a staff address, reset a password) land here and are exchanged for a session. */
export async function GET(req: NextRequest) {
  const u = req.nextUrl;
  const token_hash = u.searchParams.get("token_hash"), type = u.searchParams.get("type") as EmailOtpType | null, code = u.searchParams.get("code");
  const nextRaw = u.searchParams.get("next") || "/admin";
  const next = /^\/admin(\/[a-z-]*)?$/.test(nextRaw) ? nextRaw : "/admin";
  const db = await staffClient();
  let ok = false;
  if (db && token_hash && type) ok = !(await db.auth.verifyOtp({ type, token_hash })).error;
  else if (db && code) ok = !(await db.auth.exchangeCodeForSession(code)).error;
  const to = u.clone(); to.search = "";
  // every route into the back office passes two-step sign-in first
  to.pathname = ok ? "/mfa" : "/sign-in";
  to.search = ok ? `?next=${encodeURIComponent(next)}` : "?as=staff&link=expired";
  return NextResponse.redirect(to);
}
