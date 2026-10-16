import { NextResponse, type NextRequest } from "next/server";
import { createHash } from "node:crypto";
import { anon } from "@/lib/supabase";
import { clientIp } from "@/lib/ip";

/* The cookie banner posts each choice here (Cookie Policy W-03, section 5). We keep the consent ID, the policy version,
   the categories, the action and a hashed IP, through log_consent() in Mumbai. Nothing else about the visitor is kept. */
export async function POST(req: NextRequest) {
  let b: Record<string, unknown> = {};
  try { const t = await req.text(); if (t.length > 4000) return new NextResponse(null, { status: 413 }); b = JSON.parse(t || "{}"); } catch { return new NextResponse(null, { status: 400 }); }
  // the banner sends { id, v, ts, c, src, ua }: consent ID, policy version, time, categories, where the choice was made, browser family
  const id = String(b.id || "").slice(0, 80), version = String(b.v || "").slice(0, 20), action = String(b.src || "banner").slice(0, 30);
  const c = (b.c && typeof b.c === "object" ? b.c : {}) as Record<string, unknown>;
  const cats = { necessary: true, functional: c.functional === true, analytics: c.analytics === true, marketing: false };
  if (!id) return new NextResponse(null, { status: 400 });
  const ip = clientIp(req.headers);
  const db = anon();
  if (db) await db.rpc("log_consent_v2", { p_gate: process.env.FORM_GATE_KEY || "", p_consent_id: id, p_version: version, p_categories: cats, p_action: action, p_ip_hash: createHash("sha256").update((process.env.IP_HASH_SALT || "fv") + ip).digest("hex").slice(0, 32) });
  return new NextResponse(null, { status: 204 });
}
