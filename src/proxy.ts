import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { SESSION_COOKIE, sessionOnly } from "./lib/session-cookie";

/* Next.js 16 "proxy" (formerly middleware). Keeps a staff member's sign-in fresh on the back office pages, and sends signed-out visitors to the sign-in page.
   Public pages never touch the session, so no cookie is set for ordinary visitors. */
export async function proxy(req: NextRequest) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_PUBLISHABLE_KEY;
  let res = NextResponse.next({ request: req });
  if (!url || !key) return res;
  const sb = createServerClient(url, key, {
    cookieOptions: { name: SESSION_COOKIE, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", httpOnly: true },
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: list => {
        list.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, sessionOnly(options)));
      },
    },
  });
  const { data: { user } } = await sb.auth.getUser();
  if (!user && (req.nextUrl.pathname.startsWith("/admin") || req.nextUrl.pathname === "/mfa")) {
    const to = req.nextUrl.clone(); to.pathname = "/sign-in"; to.search = "?as=staff";
    return NextResponse.redirect(to);
  }
  res.headers.set("Cache-Control", "private, no-store");
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}

export const config = { matcher: ["/admin/:path*", "/sign-in", "/mfa"] };
