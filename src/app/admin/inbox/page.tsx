import Link from "next/link";
import { can, currentStaff } from "@/lib/supabase";
import { KIND_LABEL, KIND_ORDER, STATUSES, when } from "../kinds";

const PER = 50;
export default async function Inbox({ searchParams }: { searchParams: Promise<{ kind?: string; status?: string; q?: string; page?: string }> }) {
  const sp = await searchParams;
  const c = (await currentStaff())!; const s = c.staff!;
  const kinds = KIND_ORDER.filter(k => (k !== "order" || can(s, "orders")) && (k !== "application" || can(s, "apps")));
  const kind = kinds.includes(String(sp.kind)) ? String(sp.kind) : "";
  const status = String(sp.status || ""), q = String(sp.q || "").trim().slice(0, 80);
  const page = Math.max(1, parseInt(String(sp.page || "1"), 10) || 1);
  let qb = c.db.from("submissions").select("id,ref,kind,name,email,phone,status,created_at,data", { count: "exact" }).order("created_at", { ascending: false }).range((page - 1) * PER, page * PER - 1);
  if (kind) qb = qb.eq("kind", kind);
  if (status) qb = qb.eq("status", status);
  if (q) { const safe = q.replace(/[%,()]/g, " "); qb = qb.or(`name.ilike.%${safe}%,email.ilike.%${safe}%,ref.ilike.%${safe}%`); }
  const { data, count } = await qb;
  const pages = Math.max(1, Math.ceil((count || 0) / PER));
  const link = (o: Record<string, string>) => "/admin/inbox?" + new URLSearchParams(Object.entries({ kind, status, q, ...o }).filter(([, v]) => v)).toString();
  const statuses = kind ? STATUSES[kind] || [] : [...new Set(Object.values(STATUSES).flat())];
  return (
    <div className="stack-lg">
      <div className="spread"><h1 className="h2">Inbox</h1>{can(s, "export") ? <a className="btn btn-ghost btn-sm" href={`/admin/inbox/export${kind ? `?kind=${kind}` : ""}`}>Export CSV</a> : null}</div>
      <nav className="pills" aria-label="Kind"><Link className="pill" href="/admin/inbox" aria-current={!kind ? "page" : undefined}>All</Link>{kinds.map(k => <Link key={k} className="pill" href={link({ kind: k, status: "", page: "" })} aria-current={kind === k ? "page" : undefined}>{KIND_LABEL[k]}</Link>)}</nav>
      <form className="bo-filter" method="get" action="/admin/inbox">
        {kind ? <input type="hidden" name="kind" value={kind} /> : null}
        <div className="field"><label htmlFor="ist">Status</label><select className="inp" id="ist" name="status" defaultValue={status}><option value="">Any</option>{statuses.map(x => <option key={x}>{x}</option>)}</select></div>
        <div className="field grow"><label htmlFor="iq">Search name, email or reference</label><input className="inp" id="iq" name="q" defaultValue={q} /></div>
        <button className="btn btn-primary btn-sm" type="submit">Filter</button>
      </form>
      {data?.length ? <div className="tw"><table className="t"><thead><tr><th>Ref</th><th>Kind</th><th>From</th><th>Detail</th><th>Status</th><th>Received</th></tr></thead><tbody>
        {data.map(r => { const d = (r.data || {}) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
          const detail = r.kind === "health_check" ? `${d.company || ""} · ${d.result?.health || ""}` : r.kind === "order" ? `₹${Number(d.total || 0).toLocaleString("en-IN")}` : r.kind === "application" ? d.role || "" : r.kind === "partner" ? d.firm || "" : d.topic || d.message?.slice(0, 60) || "";
          return <tr key={r.id}><td><Link className="mono" href={`/admin/inbox/${r.id}`}>{r.ref}</Link></td><td className="small">{KIND_LABEL[r.kind] || r.kind}</td><td>{r.name || "—"}<br /><span className="xs muted">{r.email}</span></td><td className="small">{detail}</td><td><span className={`chip ${r.status === "New" ? "green" : "line"}`}>{r.status}</span></td><td className="small">{when(r.created_at)}</td></tr>; })}
      </tbody></table></div> : <div className="empty"><h2>Nothing here</h2><p>No submissions match.</p></div>}
      {pages > 1 ? <nav className="pagination" aria-label="Pages">{page > 1 ? <Link className="btn btn-ghost btn-sm" href={link({ page: String(page - 1) })}>Previous</Link> : <span />}<span className="small muted">Page {page} of {pages}</span>{page < pages ? <Link className="btn btn-ghost btn-sm" href={link({ page: String(page + 1) })}>Next</Link> : <span />}</nav> : null}
    </div>
  );
}
