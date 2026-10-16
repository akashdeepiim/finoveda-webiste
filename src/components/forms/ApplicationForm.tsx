"use client";
import { useActionState, useState } from "react";
import { applicationAction } from "@/lib/forms";
import type { FormState } from "@/lib/forms-core";
import Turnstile from "./Turnstile";
import { ConsentBox, Done, Field, FormError, Honeypot, PHONE_HELP } from "./bits";

const AREAS = ["Accounting and bookkeeping", "GST and income tax", "Company secretarial", "Payroll", "Internal audit", "Technology and data", "Client service", "Other"];

export default function ApplicationForm({ roles }: { roles: string[] }) {
  const [st, act, pending] = useActionState<FormState, FormData>(applicationAction, { ok: false });
  const [hide, setHide] = useState<FormState | null>(null);
  if (st.ok && st !== hide) return <Done st={st} title="Application received" text="Thank you. We read every application and will be in touch if there is a fit. We keep applications for 12 months from our decision, then delete them." again={() => setHide(st)} />;
  const v = st.ok ? {} : st.values || {}, e = st.ok ? {} : st.fields || {};
  return (
    <form action={act} className="form" noValidate key={hide?.ref || "f"} encType="multipart/form-data">
      <div className="fgrid">
        <Field id="name" label="Full name" req auto="name" value={v.name} err={e.name} />
        <Field id="email" label="Email" type="email" req auto="email" value={v.email} err={e.email} />
        <Field id="phone" label="Mobile" type="tel" req auto="tel" help={PHONE_HELP} value={v.phone} err={e.phone} />
        <Field id="city" label="City" auto="address-level2" value={v.city} err={e.city} />
        <Field id="role" label="Area you are interested in" type="select" req full options={[...roles, ...AREAS]} value={v.role} err={e.role} />
        <Field id="experience" label="Years of experience" type="select" req options={["Fresher", "Less than 2", "2 to 5", "5 to 10", "More than 10"]} value={v.experience} err={e.experience} />
        <Field id="qualification" label="Qualification" help="For example: B.Com, CA Inter, CS, CMA, MBA" value={v.qualification} err={e.qualification} />
        <div className="field full">
          <label htmlFor="cv">CV <span className="optl">(optional)</span></label>
          <input className="inp file" id="cv" name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" aria-describedby="cv-help cv-err" aria-invalid={e.cv ? true : undefined} />
          <span className="help" id="cv-help">PDF or Word, up to 4 MB. Please leave out Aadhaar, PAN, bank details, photographs, date of birth and health information.</span>
          <span className="err" id="cv-err" aria-live="polite">{e.cv || ""}</span>
        </div>
        <Field id="note" label="Anything you would like us to know" type="textarea" full rows={4} value={v.note} err={e.note} />
      </div>
      <Honeypot />
      <Turnstile reset={st} />
      <label className="check"><input type="checkbox" id="age" name="age" aria-describedby="age-err" aria-invalid={e.age ? true : undefined} /> <span>I am 18 or older.</span></label>
      <span className="err" id="age-err" aria-live="polite">{e.age || ""}</span>
      <ConsentBox purpose="to assess your application and contact you about it" keep="We keep applications for 12 months from our decision, then delete them." err={e.consent} />
      <FormError st={st} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Send application"}</button></div>
    </form>
  );
}
