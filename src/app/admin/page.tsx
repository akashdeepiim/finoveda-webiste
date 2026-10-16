import Link from "next/link";
import { can, currentStaff } from "@/lib/supabase";
import { KIND_LABEL, KIND_ORDER, when } from "./kinds";

export default async function Overview() {
  const c = (await currentStaff())!;
  const s = c.staff!;
  const kinds = KIND_ORDER.filter(k => (k !== "order" || can(s, "orders")) && (k !== "application" || can(s, "apps")));
  const counts = await Promise.all(kinds.map(async k => {
    const [{ count: open }, { count: all }] = await Promise.all([
      c.db.from("submissions").select("id", { count: "exact", head: true }).eq("kind", k).eq("status", "New"),
      c.db.from("submissions").select("id", { count: "exact", head: true }).eq("kind", k),
    ]);
    return { k, open: open || 0, all: all || 0 };
  }));
  const { data: recent } = await c.db.from("submissions").select("id,ref,kind,name,email,status,created_at").order("created_at", { ascending: false }).limit(8);
  const { count: drafts } = await c.db.from("posts").select("id", { count: "exact", head: true }).eq("status", "draft");
  return (
    <div className="stack-lg">
      <h1 className="h2">Overview</h1>
      <div className="bo-tiles">{counts.map(x => (
        <Link key={x.k} className="card bo-tile" href={`/admin/inbox?kind=${x.k}`}><span className="small muted">{KIND_LABEL[x.k]}</span><b className="num">{x.open}</b><span className="xs muted">new · {x.all} in all</span></Link>
      ))}</div>
      <div className="card"><div className="spread"><h2 className="h4">Latest in the inbox</h2><Link className="small" href="/admin/inbox">Open the inbox</Link></div>
        {recent?.length ? <div className="tw" style={{ marginTop: 14 }}><table className="t"><thead><tr><th>Ref</th><th>Kind</th><th>From</th><th>Status</th><th>Received</th></tr></thead><tbody>
          {recent.map(r => <tr key={r.id}><td><Link className="mono" href={`/admin/inbox/${r.id}`}>{r.ref}</Link></td><td>{KIND_LABEL[r.kind] || r.kind}</td><td>{r.name || r.email}</td><td><span className={`chip ${r.status === "New" ? "green" : "line"}`}>{r.status}</span></td><td className="small">{when(r.created_at)}</td></tr>)}
        </tbody></table></div> : <p className="muted" style={{ marginTop: 12 }}>Nothing yet. Submissions from the site&rsquo;s forms arrive here and by email.</p>}
      </div>
      {can(s, "draft") ? <div className="card"><div className="spread"><h2 className="h4">Blog and news</h2><Link className="small" href="/admin/posts">Open</Link></div><p className="muted" style={{ marginTop: 8 }}>{drafts || 0} draft{drafts === 1 ? "" : "s"} waiting.</p></div> : null}
    </div>
  );
}
