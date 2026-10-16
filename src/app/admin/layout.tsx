import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { can, currentStaff, ROLE_LABEL } from "@/lib/supabase";
import { signOutAction } from "@/lib/auth-actions";
import AdminNav from "./AdminNav";

export const metadata: Metadata = { title: { absolute: "Back office | FinoVeda" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const c = await currentStaff();
  if (!c) return <div className="page"><section className="wrap sec"><div className="empty"><h1 className="h3">The back office isn&rsquo;t connected</h1><p>Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY on the server.</p></div></section></div>;
  if (!c.email) redirect("/sign-in?as=staff");
  // two-step sign-in comes before anything else; the database also refuses staff rights to a session without it
  const { data: aal } = await c.db.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel !== "aal2") redirect("/mfa");
  const s = c.staff;
  if (!s || !s.active || s.role === "pending") return (
    <div className="page"><section className="wrap sec"><div className="formcard narrowbox stack">
      <h1 className="h3">Waiting for access</h1>
      <p>Signed in as <b>{c.email}</b>. Your access level has not been set yet{s && !s.active ? ", or your access is switched off" : ""}. An IT admin sets it in Team and levels.</p>
      <form action={signOutAction}><button className="btn btn-ghost btn-sm" type="submit">Sign out</button></form>
    </div></section></div>
  );
  const items = [
    ["/admin", "Overview", "view"], ["/admin/inbox", "Inbox", "view"], ["/admin/posts", "Blog and news", "draft"], ["/admin/jobs", "Careers roles", "jobs"],
    ["/admin/team", "Team and levels", "team"], ["/admin/settings", "Site settings", "settings"], ["/admin/audit", "Activity log", "delete"],
  ].filter(([, , r]) => can(s, r)) as [string, string, string][];
  return (
    <div className="page bo-page">
      <div className="wrap">
        <div className="bohead spread"><p className="small muted">Back office · <b>{s.name || c.email}</b>, {ROLE_LABEL[s.role]}</p>
          <div className="row"><Link className="small" href="/admin/password">Change password</Link><form action={signOutAction}><button className="btn btn-ghost btn-sm" type="submit">Sign out</button></form></div></div>
        <div className="bo"><AdminNav items={items.map(([h, l]) => [h, l])} /><div className="bo-main">{children}</div></div>
      </div>
    </div>
  );
}
