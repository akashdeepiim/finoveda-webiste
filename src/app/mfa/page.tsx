import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { staffClient } from "@/lib/supabase";
import { signOutAction } from "@/lib/auth-actions";
import { EnrollTotp, VerifyTotp } from "./MfaForms";

export const metadata: Metadata = { title: { absolute: "Two-step sign-in | FinoVeda" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/* After the password: staff with an authenticator enter its code; staff without one set it up first. */
export default async function Mfa({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = String((await searchParams).next || "/admin");
  const db = await staffClient();
  if (!db) redirect("/sign-in?as=staff");
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/sign-in?as=staff");
  const { data: aal } = await db.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal?.currentLevel === "aal2") redirect(/^\/admin(\/[a-z-]*)?$/.test(next) ? next : "/admin");
  const hasFactor = aal?.nextLevel === "aal2";
  return (
    <div className="page">
      <section className="wrap sec">
        <div className="formcard narrowbox stack mfa">
          <span className="label">Two-step sign-in</span>
          <h1 className="h3">{hasFactor ? "Enter the code from your authenticator app" : "Set up two-step sign-in"}</h1>
          <p className="muted small">Signed in as <b>{user.email}</b>. {hasFactor ? "Open the app on your phone and type the six-digit code shown for FinoVeda." : "Staff access to the back office needs a second step: a six-digit code from an authenticator app on your phone, such as Google Authenticator, Microsoft Authenticator or 1Password. This takes a minute, once."}</p>
          {hasFactor ? <VerifyTotp next={next} /> : <EnrollTotp next={next} />}
          <form action={signOutAction}><button className="linkbtn small muted" type="submit">Sign out</button></form>
          <p className="xs muted">Lost your phone? Ask the IT admin. The project owner removes the old authenticator in the Supabase dashboard, and you set up a new one at your next sign-in.</p>
        </div>
      </section>
    </div>
  );
}
