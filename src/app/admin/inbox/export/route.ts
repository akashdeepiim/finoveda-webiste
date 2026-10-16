import { NextResponse, type NextRequest } from "next/server";
import { can, currentStaff } from "@/lib/supabase";

export const dynamic = "force-dynamic";
const cell = (v: unknown) => { let s = v == null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };

/** CSV of the inbox for staff with the export right. Cells that a spreadsheet would run as a formula are neutralised. */
export async function GET(req: NextRequest) {
  const c = await currentStaff();
  if (!c?.staff || !can(c.staff, "export")) return new NextResponse("Not allowed", { status: 403 });
  const kind = req.nextUrl.searchParams.get("kind") || "";
  let q = c.db.from("submissions").select("ref,kind,status,name,email,phone,data,created_at").order("created_at", { ascending: false }).limit(5000);
  if (kind) q = q.eq("kind", kind);
  const { data } = await q;
  const rows = [["Reference", "Kind", "Status", "Name", "Email", "Phone", "Received", "Details"], ...(data || []).map(r => [r.ref, r.kind, r.status, r.name, r.email, r.phone, r.created_at, r.data])];
  const csv = "﻿" + rows.map(r => r.map(cell).join(",")).join("\r\n");
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="finoveda-${kind || "inbox"}-${new Date().toISOString().slice(0, 10)}.csv"`, "Cache-Control": "no-store" } });
}
