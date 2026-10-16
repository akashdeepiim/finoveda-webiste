import { can, currentStaff } from "@/lib/supabase";
import { when } from "../kinds";

export default async function Audit() {
  const c = (await currentStaff())!; const s = c.staff!;
  if (!can(s, "delete")) return <div className="empty"><h1 className="h3">Your level cannot see the activity log</h1></div>;
  const [{ data }, { data: team }] = await Promise.all([c.db.from("audit_log").select("id,actor,action,entity,entity_id,at").order("at", { ascending: false }).limit(300), c.db.from("staff").select("id,name,email")]);
  const who = (id: string | null) => { if (!id) return "The site"; const t = (team || []).find(x => x.id === id); return t?.name || t?.email || "Someone"; };
  return (
    <div className="stack-lg">
      <h1 className="h2">Activity log</h1>
      <p className="muted">Every change in the back office, with who made it and when. The latest 300 are shown.</p>
      {data?.length ? <div className="tw"><table className="t"><thead><tr><th>When</th><th>Who</th><th>What</th><th>Record</th></tr></thead><tbody>
        {data.map(r => <tr key={r.id}><td className="small">{when(r.at)}</td><td>{who(r.actor)}</td><td className="small">{r.action} {r.entity}</td><td className="xs mono muted">{r.entity_id}</td></tr>)}
      </tbody></table></div> : <div className="empty"><h2>No activity yet</h2></div>}
    </div>
  );
}
