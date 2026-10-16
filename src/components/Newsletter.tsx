"use client";
import Link from "next/link";
import { useActionState } from "react";
import { newsletterAction } from "@/lib/forms";
import type { FormState } from "@/lib/forms-core";
import Turnstile from "@/components/forms/Turnstile";

export default function Newsletter() {
  const [st, act, pending] = useActionState<FormState, FormData>(newsletterAction, { ok: false });
  if (st.ok) return <p className="small" role="status" style={{ marginTop: 18, color: "var(--mint)" }}>Thank you. You're on the list for law updates and new articles.</p>;
  return (
    <form action={act} className="stack-sm" style={{ marginTop: 18, maxWidth: 380 }} noValidate>
      <label htmlFor="nlEmail" className="small" style={{ color: "var(--paper)", fontWeight: 600 }}>Law updates and new articles, by email</label>
      <div className="nl"><input id="nlEmail" name="email" type="email" placeholder="you@company.com" autoComplete="email" required aria-invalid={!!st.fields?.email} aria-describedby="nlMsg" /><button className="btn btn-mint btn-sm" type="submit" disabled={pending}>{pending ? "…" : "Subscribe"}</button></div>
      <input className="hp" tabIndex={-1} autoComplete="off" name="website" aria-hidden="true" />
      <Turnstile reset={st} />
      <label className="check"><input type="checkbox" name="consent" aria-describedby="nlMsg" /> <span>I agree to FinoVeda using my email to send these updates until I unsubscribe. <Link href="/legal/privacy#s13-marketing-and-your-choices">Privacy Policy</Link></span></label>
      <span id="nlMsg" className="xs" aria-live="polite" style={{ color: "#FFB4A8" }}>{st.fields?.email || st.fields?.consent || st.error || ""}</span>
    </form>
  );
}
