"use client";
import { useActionState, useEffect, useState, useTransition } from "react";
import { confirmEnrollAction, startEnrollAction, verifyCodeAction, type MfaState } from "@/lib/mfa-actions";

const CodeField = ({ err }: { err?: string }) => (
  <div className="field">
    <label htmlFor="code">Six-digit code</label>
    <input className="inp mono codeinp" id="code" name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required autoFocus aria-describedby="code-err" aria-invalid={err ? true : undefined} />
    <span className="err" id="code-err" aria-live="polite">{err || ""}</span>
  </div>
);

export function VerifyTotp({ next }: { next: string }) {
  const [st, act, pending] = useActionState<MfaState, FormData>(verifyCodeAction, {});
  return (
    <form action={act} className="form">
      <input type="hidden" name="next" value={next} />
      <CodeField err={st.error} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Checking…" : "Continue"}</button></div>
    </form>
  );
}

export function EnrollTotp({ next }: { next: string }) {
  const [setup, setSetup] = useState<MfaState>({});
  const [starting, start] = useTransition();
  const [st, act, pending] = useActionState<MfaState, FormData>(confirmEnrollAction, {});
  useEffect(() => { start(async () => setSetup(await startEnrollAction())); }, []);
  const s = st.factorId ? st : setup;
  if (starting && !s.factorId) return <p className="small muted" role="status">Preparing your code…</p>;
  if (!s.factorId) return <div className="notice bad" role="alert"><span aria-hidden="true">!</span><div>{setup.error || "Couldn't start the set-up."} <button type="button" className="linkbtn" onClick={() => start(async () => setSetup(await startEnrollAction()))}>Try again</button></div></div>;
  return (
    <form action={act} className="form">
      <ol className="mfa-steps">
        <li><b>Scan this code</b> with your authenticator app, or type the key below it.
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="qr" src={s.qr} width={180} height={180} alt="QR code to add FinoVeda to your authenticator app" />
          <code className="key">{s.secret}</code></li>
        <li><b>Enter the six-digit code</b> the app now shows for FinoVeda.</li>
      </ol>
      <input type="hidden" name="factorId" value={s.factorId} /><input type="hidden" name="qr" value={s.qr} /><input type="hidden" name="secret" value={s.secret} /><input type="hidden" name="next" value={next} />
      <CodeField err={st.error} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Checking…" : "Turn on two-step sign-in"}</button></div>
    </form>
  );
}
