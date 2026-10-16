"use client";
import { useActionState } from "react";
import { saveSettingsAction, type ActState } from "@/lib/admin-actions";
import { Msg } from "../bits";

const F: [string, string, string?][] = [
  ["email", "Public email"], ["email2", "Second email (optional)"], ["mobile", "Mobile"], ["phone", "Office phone"], ["whatsapp", "WhatsApp number", "Digits only, with the country code: 919958907329"],
  ["office", "Registered office"], ["gstin", "FinoVeda's GSTIN", "Leave empty until registered. When set, the store says prices include GST and asks buyers for their GSTIN."],
  ["bookingUrl", "Calendar booking link", "https:// link to your booking page. Empty means Book a call uses the request form."], ["portalUrl", "Client portal address"], ["formatsUrl", "Formats app address"], ["mapsUrl", "Google Maps link"],
  ["ga4Id", "Google Analytics 4 measurement ID", "G-XXXXXXX. Analytics loads only for visitors who accept analytics cookies."],
  ["gscVerification", "Google Search Console verification code", "Only the content value of the google-site-verification meta tag."],
  ["mailTo", "Where form submissions are emailed"],
];
export default function SettingsForm({ v }: { v: Record<string, string> }) {
  const [st, act, pending] = useActionState<ActState, FormData>(saveSettingsAction, {});
  return (
    <form action={act} className="formcard form">
      <div className="fgrid">{F.map(([k, l, h]) => (
        <div className={`field${k === "office" || k === "gscVerification" ? " full" : ""}`} key={k}><label htmlFor={`s-${k}`}>{l}</label>
          <input className="inp" id={`s-${k}`} name={k} defaultValue={v[k] || ""} aria-describedby={h ? `s-${k}-h` : undefined} />{h ? <span className="help" id={`s-${k}-h`}>{h}</span> : null}</div>
      ))}</div>
      <Msg st={st} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save settings"}</button></div>
    </form>
  );
}
