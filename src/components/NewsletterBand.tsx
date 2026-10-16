"use client";
import Link from "next/link";
import { useActionState, useId } from "react";
import { newsletterAction } from "@/lib/forms";
import type { FormState } from "@/lib/forms-core";
import Turnstile from "@/components/forms/Turnstile";

/** Newsletter sign-up inside pages (the footer has its own). Consent is a separate, unticked box. */
export default function NewsletterBand({ compact }: { compact?: boolean }) {
  const [st, act, pending] = useActionState<FormState, FormData>(newsletterAction, { ok: false });
  const id = useId();
  const form = st.ok ? <p className="small" role="status"><b>Thank you.</b> You&rsquo;re on the list for law updates and new articles.</p> : (
    <form action={act} className="stack-sm" noValidate>
      <div className="nlrow"><label className="sr" htmlFor={`${id}e`}>Email</label><input className="inp" id={`${id}e`} name="email" type="email" placeholder="you@company.com" autoComplete="email" aria-describedby={`${id}m`} aria-invalid={st.fields?.email ? true : undefined} defaultValue={st.values?.email} />
        <button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "…" : "Subscribe"}</button></div>
      <input className="hp" tabIndex={-1} autoComplete="off" name="website" aria-hidden="true" />
      <Turnstile reset={st} />
      <label className="check xs"><input type="checkbox" name="consent" /> <span>I agree to FinoVeda using my email to send these updates until I unsubscribe. <Link href="/legal/privacy#s13-marketing-and-your-choices">Privacy Policy</Link></span></label>
      <span id={`${id}m`} className="err" aria-live="polite">{st.fields?.email || st.fields?.consent || st.error || ""}</span>
    </form>
  );
  if (compact) return <div className="card asidecard"><h2 className="asideh">Get updates by email</h2><p className="small muted" style={{ margin: "6px 0 12px" }}>New articles and dated news, a few times a month.</p>{form}</div>;
  return (
    <section className="wrap sec tight"><div className="card nlband">
      <div><h2 className="h3">Get law updates by email</h2><p className="muted" style={{ marginTop: 8 }}>New articles and dated news, a few times a month. No other use of your email.</p></div>
      {form}
    </div></section>
  );
}
