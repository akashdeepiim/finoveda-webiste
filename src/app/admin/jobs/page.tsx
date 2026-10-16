import { can, currentStaff } from "@/lib/supabase";
import { deleteJobAction } from "@/lib/admin-actions";
import JobForm from "./JobForm";

export default async function Jobs({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const edit = (await searchParams).edit || "";
  const c = (await currentStaff())!; const s = c.staff!;
  if (!can(s, "jobs")) return <div className="empty"><h1 className="h3">Your level cannot change careers roles</h1></div>;
  const { data } = await c.db.from("jobs").select("*").order("created_at", { ascending: false });
  const cur = (data || []).find(j => j.id === edit);
  const body = (b: unknown) => Array.isArray(b) ? b.join("\n\n") : typeof b === "string" ? b : "";
  return (
    <div className="stack-lg">
      <h1 className="h2">Careers roles</h1>
      <p className="muted">Open roles appear on the Careers page with their own entry in search results. Draft and closed roles stay here.</p>
      {data?.length ? <div className="tw"><table className="t"><thead><tr><th>Role</th><th>Status</th><th /></tr></thead><tbody>
        {data.map(j => <tr key={j.id}><td><b>{j.title}</b><br /><span className="xs muted">{[j.team, j.location, j.kind].filter(Boolean).join(" · ")}</span></td><td><span className={`chip ${j.status === "open" ? "green" : "line"}`}>{j.status}</span></td>
          <td className="r"><div className="row" style={{ justifyContent: "flex-end" }}><a className="small" href={`/admin/jobs?edit=${j.id}`}>Edit</a><form action={deleteJobAction}><input type="hidden" name="id" value={j.id} /><button className="linkbtn small danger" type="submit">Delete</button></form></div></td></tr>)}
      </tbody></table></div> : <div className="empty"><h2>No roles yet</h2><p>The Careers page invites open applications until you add one.</p></div>}
      <h2 className="h3">{cur ? `Edit: ${cur.title}` : "Add a role"}</h2>
      <JobForm key={cur?.id || "new"} j={cur ? { id: cur.id, slug: cur.slug, title: cur.title, team: cur.team || "", location: cur.location || "", kind: cur.kind || "Full time", summary: cur.summary || "", body: body(cur.body), status: cur.status } : undefined} />
    </div>
  );
}
