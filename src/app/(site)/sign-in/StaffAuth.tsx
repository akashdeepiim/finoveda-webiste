"use client";
import { useActionState, useState } from "react";
import { resetAction, signInAction, signUpAction, type AuthState } from "@/lib/auth-actions";

/** Staff sign-in for the website back office. New accounts start with no access until an IT admin sets a level. */
export default function StaffAuth({ expired }: { expired?: boolean }) {
  const [mode, setMode] = useState<"in" | "up" | "reset">("in");
  const [inSt, inAct, inP] = useActionState<AuthState, FormData>(signInAction, {});
  const [upSt, upAct, upP] = useActionState<AuthState, FormData>(signUpAction, {});
  const [rsSt, rsAct, rsP] = useActionState<AuthState, FormData>(resetAction, {});
  const msg = (s: AuthState) => s.error ? <div className="notice bad" role="alert"><span aria-hidden="true">!</span><div>{s.error}</div></div> : s.info ? <div className="notice good" role="status"><span aria-hidden="true">✓</span><div>{s.info}</div></div> : null;
  return (
    <div className="stack">
      {expired ? <div className="notice warn"><span aria-hidden="true">!</span><div>That link has expired or was already used. Sign in, or ask for a new one.</div></div> : null}
      {mode === "in" && <form action={inAct} className="form" noValidate>
        <div className="field"><label htmlFor="se">Work email</label><input className="inp" id="se" name="email" type="email" autoComplete="username" defaultValue={inSt.email} required /></div>
        <div className="field"><label htmlFor="sp">Password</label><input className="inp" id="sp" name="password" type="password" autoComplete="current-password" required /></div>
        {msg(inSt)}
        <div className="row"><button className="btn btn-primary" type="submit" disabled={inP}>{inP ? "Signing in…" : "Sign in"}</button><button type="button" className="linkbtn small" onClick={() => setMode("reset")}>Forgot your password?</button></div>
        <p className="small muted">New to the team? <button type="button" className="linkbtn" onClick={() => setMode("up")}>Create a staff account</button></p>
      </form>}
      {mode === "up" && <form action={upAct} className="form" noValidate>
        <div className="field"><label htmlFor="un">Your name</label><input className="inp" id="un" name="name" autoComplete="name" required /></div>
        <div className="field"><label htmlFor="ue">Work email</label><input className="inp" id="ue" name="email" type="email" autoComplete="username" defaultValue={upSt.email} required /></div>
        <div className="field"><label htmlFor="up">Password</label><input className="inp" id="up" name="password" type="password" autoComplete="new-password" minLength={12} required aria-describedby="up-h" /><span className="help" id="up-h">At least 12 characters.</span></div>
        {msg(upSt)}
        <div className="row"><button className="btn btn-primary" type="submit" disabled={upP || upSt.ok}>{upP ? "Creating…" : "Create account"}</button><button type="button" className="linkbtn small" onClick={() => setMode("in")}>Back to sign in</button></div>
        <p className="xs muted">A new account has no access until an IT admin sets its level.</p>
      </form>}
      {mode === "reset" && <form action={rsAct} className="form" noValidate>
        <div className="field"><label htmlFor="re">Work email</label><input className="inp" id="re" name="email" type="email" autoComplete="username" required /></div>
        {msg(rsSt)}
        <div className="row"><button className="btn btn-primary" type="submit" disabled={rsP}>{rsP ? "Sending…" : "Send reset link"}</button><button type="button" className="linkbtn small" onClick={() => setMode("in")}>Back to sign in</button></div>
      </form>}
    </div>
  );
}
