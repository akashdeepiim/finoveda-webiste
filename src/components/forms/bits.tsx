"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { FormState } from "@/lib/forms-core";
import { IC } from "../icons-client";

export const PHONE_HELP = "10-digit mobile, or + and country code";

type FieldProps = {
  id: string; name?: string; label: string; type?: string; req?: boolean; full?: boolean; help?: string; auto?: string; value?: string;
  options?: (string | [string, string])[]; err?: string; rows?: number; placeholder?: string; maxLength?: number;
};
/** One labelled control with its help and error text tied to it for screen readers. */
export function Field({ id, name, label, type = "text", req, full, help, auto, value, options, err, rows, placeholder, maxLength }: FieldProps) {
  const desc = [help ? `${id}-help` : "", `${id}-err`].filter(Boolean).join(" ");
  const common = { id, name: name || id, "aria-describedby": desc, "aria-invalid": err ? true : undefined, required: req, className: "inp" } as const;
  let ctl: React.ReactNode;
  if (type === "select") ctl = <select {...common} defaultValue={value || ""}><option value="">Choose</option>{(options || []).map(o => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}</select>;
  else if (type === "textarea") ctl = <textarea {...common} defaultValue={value} rows={rows || 5} maxLength={maxLength || 4000} placeholder={placeholder} />;
  else ctl = <input {...common} type={type} autoComplete={auto} defaultValue={value} inputMode={type === "tel" ? "tel" : undefined} placeholder={placeholder} maxLength={maxLength || 200} />;
  return (
    <div className={`field${full ? " full" : ""}`}>
      <label htmlFor={id}>{label}{!req && <span className="optl"> (optional)</span>}</label>
      {ctl}
      {help && <span className="help" id={`${id}-help`}>{help}</span>}
      <span className="err" id={`${id}-err`} aria-live="polite">{err || ""}</span>
    </div>
  );
}

export function Honeypot() {
  return <div className="hp" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>;
}

/** The notice for forms that rely on legitimate use (W-02, section 3): no box to tick, but the purpose and retention are stated. */
export function UseNotice({ purpose, keep = "We keep it for 12 months after our last contact unless you become a client." }: { purpose: string; keep?: string }) {
  return (
    <div className="dpdp"><p><b>How we use these details.</b> FINOVEDA PRIVATE LIMITED uses what you enter here {purpose}. {keep} You can ask for a copy, correction or erasure through a <Link href="/contact/privacy-request">privacy request</Link> or at governance@finoveda.com. <Link href="/legal/privacy#s3-what-we-collect-why-and-on-what">Privacy Policy</Link>, version 1.0.</p></div>
  );
}

/** The consent notice and box for forms that rely on consent. The box is never ticked for you. */
export function ConsentBox({ id = "consent", purpose, keep, err }: { id?: string; purpose: string; keep: string; err?: string }) {
  return (
    <>
      <div className="dpdp" id={`${id}-notice`}><p><b>How we use these details.</b> FINOVEDA PRIVATE LIMITED uses what you enter here {purpose}. {keep} You can withdraw consent, or ask for a copy, correction or erasure, through a <Link href="/contact/privacy-request">privacy request</Link> or at governance@finoveda.com; withdrawing is as easy as giving it. If you are not satisfied with our reply, you may complain to the Data Protection Board of India. <Link href="/legal/privacy">Privacy Policy</Link>, version 1.0.</p></div>
      <label className="check"><input type="checkbox" id={id} name={id} aria-describedby={`${id}-notice ${id}-err`} aria-invalid={err ? true : undefined} /> <span>I agree to FinoVeda using these details for this purpose.</span></label>
      <span className="err" id={`${id}-err`} aria-live="polite">{err || ""}</span>
    </>
  );
}

/** The result of a submission: focus moves here so it is announced. */
export function Done({ st, title, text, again }: { st: FormState; title: string; text: string; again?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <div className="done" ref={ref} tabIndex={-1} role="status">
      <span className="tick" dangerouslySetInnerHTML={{ __html: IC["check-circle"] || "" }} />
      <h2 className="h3">{title}</h2>
      <p>{text}</p>
      {st.ref && st.ref !== "OK" ? <p className="small muted">Reference <span className="mono">{st.ref}</span></p> : null}
      {again ? <button type="button" className="btn btn-ghost btn-sm" onClick={again}>Send another</button> : null}
    </div>
  );
}

export function FormError({ st }: { st: FormState }) {
  return st.error ? <div className="notice bad" role="alert"><span dangerouslySetInnerHTML={{ __html: IC.warning || "" }} /><div>{st.error}</div></div> : null;
}
