"use server";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { can, currentStaff } from "./supabase";
import { SETTING_RULES, type Settings } from "./settings";
import { seedRows } from "./posts";
import { textToBlocks } from "./blocks-text";
import { STATUSES } from "@/app/admin/kinds";

/* Back office changes. Every action checks the signed-in level here, and row-level security in Mumbai checks it again. */
export type ActState = { ok?: boolean; error?: string; info?: string };
async function need(right: string) {
  const c = await currentStaff();
  if (!c?.staff || !can(c.staff, right)) throw new Error("Your level cannot do this.");
  return c as { db: NonNullable<typeof c>["db"]; staff: NonNullable<NonNullable<typeof c>["staff"]>; email: string | null };
}
const fail = (e: unknown): ActState => ({ error: e instanceof Error ? e.message : "That didn't work." });

export async function setStatusAction(id: string, kind: string, status: string): Promise<ActState> {
  try {
    const { db } = await need("status");
    if (!(STATUSES[kind] || []).includes(status)) return { error: "Choose a status from the list." };
    const { error } = await db.from("submissions").update({ status }).eq("id", id);
    if (error) return { error: "The status didn't save." };
    revalidatePath("/admin", "layout");
    return { ok: true, info: "Status saved." };
  } catch (e) { return fail(e); }
}

export async function addNoteAction(_p: ActState, fd: FormData): Promise<ActState> {
  try {
    const { db, staff } = await need("note");
    const id = String(fd.get("id") || ""), text = String(fd.get("text") || "").trim().slice(0, 4000);
    if (!text) return { error: "Write a note first." };
    const { error } = await db.from("submission_notes").insert({ submission_id: id, author: staff.id, text });
    if (error) return { error: "The note didn't save." };
    revalidatePath(`/admin/inbox/${id}`);
    return { ok: true };
  } catch (e) { return fail(e); }
}

export async function deleteSubmissionAction(fd: FormData) {
  const { db } = await need("delete");
  const id = String(fd.get("id") || "");
  const { data } = await db.from("submissions").select("kind,data").eq("id", id).maybeSingle();
  const cv = (data?.data as { cv?: string } | null)?.cv;
  if (cv) await db.storage.from("applications").remove([cv]);
  await db.from("submissions").delete().eq("id", id);
  revalidatePath("/admin", "layout");
  redirect("/admin/inbox");
}

/* ---------- posts ---------- */
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const postSchema = z.object({
  kind: z.enum(["blog", "news"]), slug: z.string().trim().toLowerCase().regex(slugRe, "Use lower-case words joined by hyphens").max(120),
  title: z.string().trim().min(4, "Enter a title").max(200), dek: z.string().trim().max(400).optional().default(""),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a date"), author: z.string().trim().max(120).optional().default("FinoVeda Editorial"),
  tags: z.string().optional().default(""), read_mins: z.coerce.number().int().min(1).max(120).optional().default(5),
  body: z.string().max(200000).optional().default(""), sources: z.string().max(20000).optional().default(""),
  area: z.string().trim().max(60).optional().default(""), news_kind: z.enum(["Regulatory", "Company", ""]).optional().default(""),
  summary: z.string().trim().max(2000).optional().default(""), source_title: z.string().trim().max(300).optional().default(""), source_url: z.string().trim().max(600).optional().default(""),
  cover_url: z.string().trim().max(600).optional().default(""), cover_alt: z.string().trim().max(300).optional().default(""), status: z.enum(["draft", "published"]),
});
const parseSources = (s: string) => s.split("\n").map(l => l.trim()).filter(Boolean).map(l => { const m = /^(.*?)\s*\|\s*(https?:\/\/\S+)$/.exec(l); return m ? { title: m[1], url: m[2] } : { title: l }; });

export async function savePostAction(_p: ActState, fd: FormData): Promise<ActState> {
  try {
    const { db, staff } = await need("draft");
    const raw = Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")) as Record<string, string>;
    const p = postSchema.safeParse(raw);
    if (!p.success) return { error: p.error.issues.map(i => `${String(i.path[0])}: ${i.message}`).join(". ") };
    const d = p.data;
    if (d.status === "published" && !can(staff, "publish")) return { error: "Your level can save drafts; a manager or above publishes." };
    if (d.cover_url && !d.cover_alt) return { error: "Describe the cover image in the alt text box. Every image needs one." };
    if (d.cover_url && !/^https:\/\/[a-z0-9]+\.supabase\.co\/storage\/v1\/object\/public\/media\//.test(d.cover_url)) return { error: "Upload the cover image here rather than linking to it." };
    const row = {
      kind: d.kind, slug: d.slug, title: d.title, dek: d.dek, date: d.date, author: d.author || "FinoVeda Editorial", read_mins: d.read_mins,
      tags: d.tags.split(",").map(t => t.trim()).filter(Boolean).slice(0, 8), body: textToBlocks(d.body), sources: parseSources(d.sources),
      area: d.area, news_kind: d.news_kind, summary: d.summary, source: d.source_url ? { title: d.source_title || d.source_url, url: d.source_url } : null,
      cover_url: d.cover_url || null, cover_alt: d.cover_alt || null, status: d.status, updated_by: staff.id,
    };
    const id = String(fd.get("id") || "");
    const res = id ? await db.from("posts").update(row).eq("id", id).select("id").maybeSingle() : await db.from("posts").insert({ ...row, created_by: staff.id }).select("id").maybeSingle();
    if (res.error) return { error: /duplicate|unique/i.test(res.error.message) ? "Another post already uses that address. Change the slug." : "The post didn't save." };
    updateTag("posts");
    revalidatePath(d.kind === "blog" ? "/blog" : "/news", "layout");
    if (!id && res.data?.id) redirect(`/admin/posts/${res.data.id}?saved=1`);
    return { ok: true, info: d.status === "published" ? "Saved and published." : "Draft saved." };
  } catch (e) { if ((e as { digest?: string })?.digest?.startsWith("NEXT_REDIRECT")) throw e; return fail(e); }
}

export async function deletePostAction(fd: FormData) {
  const { db } = await need("delete");
  await db.from("posts").delete().eq("id", String(fd.get("id") || ""));
  updateTag("posts");
  redirect("/admin/posts");
}

/** Copies the launch articles that ship with the site into the database, so they can be edited here. Existing slugs are left alone. */
export async function importSeedsAction(): Promise<ActState> {
  try {
    const { db, staff } = await need("publish");
    const { data: have } = await db.from("posts").select("kind,slug");
    const seen = new Set((have || []).map(r => r.kind + "/" + r.slug));
    const rows = [...seedRows("blog"), ...seedRows("news")].filter(r => !seen.has(r.kind + "/" + r.slug)).map(r => ({ ...r, created_by: staff.id, updated_by: staff.id }));
    if (!rows.length) return { ok: true, info: "The launch articles are already here." };
    const { error } = await db.from("posts").insert(rows);
    if (error) return { error: "The import didn't complete." };
    updateTag("posts");
    return { ok: true, info: `${rows.length} launch article${rows.length > 1 ? "s" : ""} imported.` };
  } catch (e) { return fail(e); }
}

export async function uploadCoverAction(fd: FormData): Promise<{ url?: string; error?: string }> {
  try {
    const { db } = await need("draft");
    const f = fd.get("file");
    if (!f || typeof f === "string" || !f.size) return { error: "Choose an image." };
    if (!["image/jpeg", "image/png", "image/webp", "image/avif"].includes(f.type)) return { error: "Use a JPEG, PNG, WebP or AVIF image." };
    if (f.size > 4 * 1024 * 1024) return { error: "Keep images under 4 MB." };
    const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" }[f.type];
    const path = `covers/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
    const { error } = await db.storage.from("media").upload(path, f, { contentType: f.type, upsert: false, cacheControl: "31536000" });
    if (error) return { error: "The upload didn't complete." };
    return { url: db.storage.from("media").getPublicUrl(path).data.publicUrl };
  } catch (e) { return { error: e instanceof Error ? e.message : "Upload failed." }; }
}

/* ---------- careers roles ---------- */
const jobSchema = z.object({
  slug: z.string().trim().toLowerCase().regex(slugRe, "Use lower-case words joined by hyphens").max(120), title: z.string().trim().min(3, "Enter a title").max(160),
  team: z.string().trim().max(120).optional().default(""), location: z.string().trim().max(120).optional().default(""), kind: z.string().trim().max(60).optional().default("Full time"),
  summary: z.string().trim().max(1000).optional().default(""), body: z.string().trim().max(20000).optional().default(""), status: z.enum(["draft", "open", "closed"]),
});
export async function saveJobAction(_p: ActState, fd: FormData): Promise<ActState> {
  try {
    const { db, staff } = await need("jobs");
    const p = jobSchema.safeParse(Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string")));
    if (!p.success) return { error: p.error.issues.map(i => `${String(i.path[0])}: ${i.message}`).join(". ") };
    const row = { ...p.data, body: p.data.body.split(/\n{2,}/).map(s => s.trim()).filter(Boolean) };
    const id = String(fd.get("id") || "");
    const res = id ? await db.from("jobs").update(row).eq("id", id) : await db.from("jobs").insert({ ...row, created_by: staff.id });
    if (res.error) return { error: /duplicate|unique/i.test(res.error.message) ? "Another role already uses that slug." : "The role didn't save." };
    updateTag("jobs"); revalidatePath("/careers"); revalidatePath("/admin/jobs");
    return { ok: true, info: "Role saved." };
  } catch (e) { return fail(e); }
}
export async function deleteJobAction(fd: FormData) {
  const { db } = await need("jobs");
  await db.from("jobs").delete().eq("id", String(fd.get("id") || ""));
  updateTag("jobs"); revalidatePath("/careers");
  redirect("/admin/jobs");
}

/* ---------- team ---------- */
export async function setStaffAction(_p: ActState, fd: FormData): Promise<ActState> {
  try {
    const { db, staff } = await need("team");
    const id = String(fd.get("id") || ""), role = String(fd.get("role") || ""), active = fd.get("active") === "on";
    if (!["pending", "assistant", "manager", "partner", "itadmin"].includes(role)) return { error: "Choose a level." };
    if (id === staff.id && (role !== "itadmin" || !active)) return { error: "You can't lower or switch off your own access. Ask another IT admin." };
    const { error } = await db.from("staff").update({ role, active }).eq("id", id);
    if (error) return { error: "The change didn't save." };
    revalidatePath("/admin/team");
    return { ok: true, info: "Saved." };
  } catch (e) { return fail(e); }
}

/* ---------- site settings ---------- */
const EDITABLE: (keyof Settings)[] = ["email", "email2", "mobile", "phone", "whatsapp", "office", "gstin", "bookingUrl", "portalUrl", "formatsUrl", "mapsUrl", "ga4Id", "gscVerification", "mailTo"];
export async function saveSettingsAction(_p: ActState, fd: FormData): Promise<ActState> {
  try {
    const { db, staff } = await need("settings");
    const rows: { key: string; value: string; updated_by: string }[] = [];
    for (const k of EDITABLE) {
      const v = String(fd.get(k) ?? "").trim();
      const rule = SETTING_RULES[k];
      if (rule && !rule.test(v)) return { error: `${k}: that value isn't in the expected form.` };
      rows.push({ key: k, value: v, updated_by: staff.id });
    }
    const { error } = await db.from("settings").upsert(rows, { onConflict: "key" });
    if (error) return { error: "Settings didn't save." };
    updateTag("settings"); revalidatePath("/", "layout");
    return { ok: true, info: "Settings saved. The site picks them up straight away." };
  } catch (e) { return fail(e); }
}
