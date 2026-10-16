import "server-only";
import { headers } from "next/headers";
import { clientIp } from "./ip";

/* Cloudflare Turnstile, the bot check on the public forms. It is switched on only when both keys are set on the server
   (NEXT_PUBLIC_TURNSTILE_SITE_KEY for the widget, TURNSTILE_SECRET_KEY for this check); until then forms rely on the
   hidden trap field and the hourly limit. Each token is single-use and expires after five minutes. */
export const turnstileOn = () => !!(process.env.TURNSTILE_SECRET_KEY && process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

export async function passesTurnstile(token: unknown): Promise<boolean> {
  if (!turnstileOn()) return true;
  const t = typeof token === "string" ? token.trim() : "";
  if (!t || t.length > 2048) return false;
  const h = await headers();
  const ip = clientIp(h); 
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY!, response: t, ...(ip && ip !== "unknown" ? { remoteip: ip } : {}) });
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, signal: AbortSignal.timeout(6000) });
    const j = (await r.json()) as { success?: boolean };
    return !!j.success;
  } catch { return false; }
}

export const BOT_MESSAGE = "We couldn't confirm the form was sent by a person. Please wait a moment and try again.";
