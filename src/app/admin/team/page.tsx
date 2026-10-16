import { Fragment } from "react";
import { can, currentStaff, ROLE_LABEL, RIGHTS } from "@/lib/supabase";
import StaffRow from "./StaffRow";
import { when } from "../kinds";

const RIGHT_LABEL: Record<string, string> = { view: "see the inbox", status: "change status", note: "add notes", draft: "write drafts", publish: "publish", jobs: "manage roles", export: "export CSV", orders: "see orders", delete: "delete and see the activity log", apps: "see job applications and CVs", team: "set levels", settings: "change site settings" };

export default async function Team() {
  const c = (await currentStaff())!; const s = c.staff!;
  if (!can(s, "team")) return <div className="empty"><h1 className="h3">Your level cannot change the team</h1></div>;
  const { data } = await c.db.from("staff").select("id,email,name,role,active,created_at").order("created_at");
  return (
    <div className="stack-lg">
      <h1 className="h2">Team and levels</h1>
      <p className="muted">New staff accounts start as “Awaiting access” and can see nothing until you set a level. Everyone signs in with a password and a code from an authenticator app.</p>
      <div className="notice"><span aria-hidden="true">i</span><div>If someone loses the phone with their authenticator, the project owner removes it in the Supabase dashboard (Authentication, Users, the person, then their factor). They set up a new one at their next sign-in.</div></div>
      <div className="tw"><table className="t"><thead><tr><th>Person</th><th>Level</th><th>Active</th><th /></tr></thead><tbody>
        {(data || []).map(m => <StaffRow key={m.id} m={{ id: m.id, email: m.email, name: m.name || "", role: m.role, active: m.active, since: when(m.created_at) }} self={m.id === s.id} />)}
      </tbody></table></div>
      <div className="card"><h2 className="h4">What each level can do</h2><dl className="kv" style={{ marginTop: 12 }}>{Object.entries(RIGHTS).map(([r, list]) => <Fragment key={r}><dt>{ROLE_LABEL[r]}</dt><dd>{list.map(x => RIGHT_LABEL[x] || x).join(", ")}</dd></Fragment>)}</dl></div>
    </div>
  );
}
