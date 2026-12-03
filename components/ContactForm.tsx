"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";

const stageOptions = ["Formation / pre-seed", "Seed", "Series A+ / growth", "Scale / pre-IPO", "Not sure yet"];

export function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Something went wrong.");
      setState("success");
      setMessage(data.message);
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  if (state === "success") return (
    <div className="form-success"><CheckCircle2 /><span>Received</span><h2>That’s with us.</h2><p>{message}</p><button onClick={() => setState("idle")}>Send another enquiry</button></div>
  );

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-grid">
        <label><span>Your name</span><input name="name" required autoComplete="name" placeholder="Founder or operator" maxLength={80} /></label>
        <label><span>Work email</span><input name="email" required type="email" autoComplete="email" placeholder="you@company.com" maxLength={140} /></label>
      </div>
      <div className="field-grid">
        <label><span>Company</span><input name="company" required autoComplete="organization" placeholder="Your startup" maxLength={120} /></label>
        <label><span>Phone <em>optional</em></span><input name="phone" autoComplete="tel" placeholder="+91" maxLength={30} /></label>
      </div>
      <div className="field-grid">
        <label><span>Your stage</span><select name="stage" required defaultValue=""><option value="" disabled>Select a stage</option>{stageOptions.map((option) => <option key={option}>{option}</option>)}</select></label>
        <label><span>What would you like to discuss?</span><select name="service" required defaultValue=""><option value="" disabled>Select a focus</option><option>Finance setup</option><option>Books and compliance</option><option>Virtual CFO advisory</option><option>Fundraise or diligence</option><option>ESOP / FEMA / transaction</option><option>Something else</option></select></label>
      </div>
      <label><span>What is keeping you up?</span><textarea name="message" required minLength={10} placeholder="A little context helps us make the first conversation useful." rows={5} maxLength={1200} /></label>
      <label className="honeypot" aria-hidden="true"><span>Website</span><input name="website" tabIndex={-1} autoComplete="off" /></label>
      <div className="form-action">
        <p>By sending this, you agree to our <Link href="/privacy">privacy notice</Link>.</p>
        <button className="button button--dark" disabled={state === "loading"}>{state === "loading" ? <LoaderCircle className="spin" /> : <>Request diagnostic <ArrowRight /></>}</button>
      </div>
      {state === "error" && <p className="form-error" role="alert">{message}</p>}
    </form>
  );
}
