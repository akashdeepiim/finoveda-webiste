import Link from "next/link";
import { notFound } from "next/navigation";
import { can, currentStaff } from "@/lib/supabase";
import { deletePostAction } from "@/lib/admin-actions";
import { blocksToText } from "@/lib/blocks-text";
import PostEditor, { type PostForm } from "../PostEditor";

/* /admin/posts/new?kind=blog|news creates; /admin/posts/<id> edits. */
export default async function EditPost({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ kind?: string; saved?: string }> }) {
  const id = (await params).id, sp = await searchParams;
  const c = (await currentStaff())!; const s = c.staff!;
  if (!can(s, "draft")) return <div className="empty"><h1 className="h3">Your level cannot edit posts</h1></div>;
  let p: PostForm;
  if (id === "new") {
    const kind = sp.kind === "news" ? "news" : "blog";
    p = { kind, slug: "", title: "", dek: "", date: new Date().toISOString().slice(0, 10), author: "FinoVeda Editorial", tags: "", read_mins: 5, body: "", sources: "", area: "", news_kind: "Regulatory", summary: "", source_title: "", source_url: "", cover_url: "", cover_alt: "", status: "draft" };
  } else {
    const { data: r } = await c.db.from("posts").select("*").eq("id", id).maybeSingle();
    if (!r) notFound();
    p = { id: r.id, kind: r.kind, slug: r.slug, title: r.title, dek: r.dek || "", date: String(r.date).slice(0, 10), author: r.author || "", tags: (r.tags || []).join(", "), read_mins: r.read_mins || 5,
      body: blocksToText(r.body || []), sources: (r.sources || []).map((x: { title: string; url?: string }) => x.url ? `${x.title} | ${x.url}` : x.title).join("\n"), area: r.area || "", news_kind: r.news_kind || "",
      summary: r.summary || "", source_title: r.source?.title || "", source_url: r.source?.url || "", cover_url: r.cover_url || "", cover_alt: r.cover_alt || "", status: r.status };
  }
  return (
    <div className="stack-lg">
      <p className="small"><Link href={`/admin/posts${p.kind === "news" ? "?kind=news" : ""}`}>← {p.kind === "news" ? "News" : "Blog"}</Link></p>
      <h1 className="h2">{p.id ? `Edit: ${p.title}` : p.kind === "news" ? "New news item" : "New article"}</h1>
      {sp.saved ? <div className="notice good" role="status"><span aria-hidden="true">✓</span><div>Saved.</div></div> : null}
      <PostEditor p={p} canPublish={can(s, "publish")} />
      {p.id && can(s, "delete") ? <form action={deletePostAction} className="row"><input type="hidden" name="id" value={p.id} /><button className="btn btn-ghost btn-sm danger" type="submit">Delete this post</button><span className="xs muted">To take a post down but keep it, set it to Draft instead.</span></form> : null}
    </div>
  );
}
