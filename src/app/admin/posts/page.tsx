import Link from "next/link";
import { can, currentStaff } from "@/lib/supabase";
import { ImportSeeds } from "./PostEditor";

export default async function Posts({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const kind = (await searchParams).kind === "news" ? "news" : "blog";
  const c = (await currentStaff())!; const s = c.staff!;
  const { data } = await c.db.from("posts").select("id,slug,title,status,date,updated_at").eq("kind", kind).order("date", { ascending: false }).limit(300);
  return (
    <div className="stack-lg">
      <div className="spread"><h1 className="h2">Blog and news</h1>{can(s, "draft") ? <Link className="btn btn-primary btn-sm" href={`/admin/posts/new?kind=${kind}`}>New {kind === "blog" ? "article" : "news item"}</Link> : null}</div>
      <nav className="pills" aria-label="Kind"><Link className="pill" href="/admin/posts" aria-current={kind === "blog" ? "page" : undefined}>Blog</Link><Link className="pill" href="/admin/posts?kind=news" aria-current={kind === "news" ? "page" : undefined}>News</Link></nav>
      {data?.length ? <div className="tw"><table className="t"><thead><tr><th>Title</th><th>Date</th><th>Status</th><th /></tr></thead><tbody>
        {data.map(p => <tr key={p.id}><td><Link href={`/admin/posts/${p.id}`}>{p.title}</Link><br /><span className="xs muted mono">/{kind}{kind === "blog" ? `/${p.slug}` : `#${p.slug}`}</span></td><td className="small">{p.date}</td><td><span className={`chip ${p.status === "published" ? "green" : "amber"}`}>{p.status === "published" ? "Published" : "Draft"}</span></td>
          <td className="r">{p.status === "published" ? <a className="small" href={kind === "blog" ? `/blog/${p.slug}` : `/news#${p.slug}`} target="_blank" rel="noopener">View</a> : null}</td></tr>)}
      </tbody></table></div> : <div className="empty"><h2>No {kind === "blog" ? "articles" : "news items"} in the database yet</h2><p>Until there are, the site shows the launch {kind === "blog" ? "articles" : "news"} that ship with it.</p></div>}
      {can(s, "publish") ? <div className="card"><h2 className="h4">Launch articles</h2><p className="muted" style={{ margin: "8px 0 14px" }}>The site ships with six articles and twelve news items. Import them to edit or unpublish them here. Anything already imported is left alone.</p><ImportSeeds /></div> : null}
    </div>
  );
}
