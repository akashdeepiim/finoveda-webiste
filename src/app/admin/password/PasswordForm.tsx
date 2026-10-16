"use client";
import { useActionState } from "react";
import { newPasswordAction, type AuthState } from "@/lib/auth-actions";

export default function PasswordForm() {
  const [st, act, pending] = useActionState<AuthState, FormData>(newPasswordAction, {});
  return (
    <form action={act} className="formcard form narrowbox">
      <div className="field"><label htmlFor="np">New password</label><input className="inp" id="np" name="password" type="password" autoComplete="new-password" minLength={12} required aria-describedby="np-h" /><span className="help" id="np-h">At least 12 characters.</span></div>
      {st.error ? <div className="notice bad" role="alert"><span aria-hidden="true">!</span><div>{st.error}</div></div> : st.info ? <div className="notice good" role="status"><span aria-hidden="true">✓</span><div>{st.info}</div></div> : null}
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save password"}</button></div>
    </form>
  );
}
