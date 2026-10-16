"use client";
import { useActionState, useState } from "react";
import { partnerAction } from "@/lib/forms";
import type { FormState } from "@/lib/forms-core";
import Turnstile from "./Turnstile";
import { Done, Field, FormError, Honeypot, PHONE_HELP, UseNotice } from "./bits";

export default function PartnerForm() {
  const [st, act, pending] = useActionState<FormState, FormData>(partnerAction, { ok: false });
  const [hide, setHide] = useState<FormState | null>(null);
  if (st.ok && st !== hide) return <Done st={st} title="Thank you" text="We will write to you about next steps." again={() => setHide(st)} />;
  const v = st.ok ? {} : st.values || {}, e = st.ok ? {} : st.fields || {};
  return (
    <form action={act} className="form" noValidate key={hide?.ref || "f"}>
      <div className="fgrid">
        <Field id="firm" label="Firm name" req full auto="organization" value={v.firm} err={e.firm} />
        <Field id="type" label="Type" type="select" req options={["CA firm", "CS firm", "CMA firm", "Registered valuer", "Advocates", "Other"]} value={v.type} err={e.type} />
        <Field id="reg" label="FRN or registration number" req value={v.reg} err={e.reg} />
        <Field id="name" label="Contact person" req auto="name" value={v.name} err={e.name} />
        <Field id="email" label="Email" type="email" req auto="email" value={v.email} err={e.email} />
        <Field id="phone" label="Mobile" type="tel" req auto="tel" help={PHONE_HELP} value={v.phone} err={e.phone} />
        <Field id="city" label="City" req auto="address-level2" value={v.city} err={e.city} />
        <Field id="areas" label="Work you would sign or appear for" type="textarea" req full rows={4} help="For example: statutory audit, tax audit, secretarial audit, valuation, bank audits" value={v.areas} err={e.areas} />
      </div>
      <Honeypot />
      <Turnstile reset={st} />
      <UseNotice purpose="to consider your firm for independent engagements and to contact you about them" keep="We keep it for 12 months after our last contact unless we work together." />
      <FormError st={st} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Register interest"}</button></div>
    </form>
  );
}
