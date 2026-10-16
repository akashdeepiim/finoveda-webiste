"use client";
import { useActionState, useState } from "react";
import { contactAction } from "@/lib/forms";
import type { FormState } from "@/lib/forms-core";
import Turnstile from "./Turnstile";
import { Done, Field, FormError, Honeypot, PHONE_HELP, UseNotice } from "./bits";

export const TOPICS = ["Book a call", "A service", "The Free Health Check", "The store or an order", "Client portal support", "Privacy request or withdraw consent", "Something else"];
const PRIV = TOPICS[5];

export default function ContactForm({ mode = "contact", service, serviceName }: { mode?: "contact" | "call" | "privacy"; service?: string; serviceName?: string }) {
  const [st, act, pending] = useActionState<FormState, FormData>(contactAction, { ok: false });
  const [hide, setHide] = useState<FormState | null>(null);
  const isCall = mode === "call", isPriv = mode === "privacy";
  if (st.ok && st !== hide) return <Done st={st} title={isCall ? "Request received" : "Message received"} text={isCall ? "We will email you to confirm a slot, usually within one working day." : isPriv ? "We acknowledge privacy requests within 2 working days and answer within 30 days." : "We usually reply within one working day."} again={() => setHide(st)} />;
  const v = st.ok ? {} : st.values || {}, e = st.ok ? {} : st.fields || {};
  const topic = v.topic || (isCall ? "Book a call" : isPriv ? PRIV : service ? "A service" : "");
  return (
    <form action={act} className="form" noValidate key={hide?.ref || "f"}>
      <input type="hidden" name="mode" value={isCall ? "call" : "contact"} />
      {service ? <input type="hidden" name="service" value={service} /> : null}
      <div className="fgrid">
        <Field id="name" label="Your name" req auto="name" value={v.name} err={e.name} />
        <Field id="company" label="Business name" auto="organization" value={v.company} err={e.company} />
        <Field id="email" label="Email" type="email" req auto="email" value={v.email} err={e.email} />
        <Field id="phone" label="Mobile" type="tel" req={isCall} auto="tel" help={PHONE_HELP} value={v.phone} err={e.phone} />
        <Field id="topic" label="What is it about?" type="select" req full options={TOPICS} value={topic} err={e.topic} />
        {isCall ? <Field id="when" label="Preferred days and times" req full help="For example: Tuesday or Wednesday afternoon, India time" value={v.when} err={e.when} /> : null}
        <Field id="message" label={isPriv ? "What would you like us to do?" : "Message"} type="textarea" req={!isCall} full err={e.message}
          value={v.message ?? (serviceName ? `I would like to know more about ${serviceName}.` : "")}
          help={isPriv ? "For example: send me a copy of my data, delete my Health Check answers, or stop the newsletter. Tell us the email you used with us." : undefined} />
      </div>
      <Honeypot />
      <Turnstile reset={st} />
      <UseNotice purpose={isPriv ? "to act on your privacy request and reply to you" : "to reply to your message and, if you ask, to arrange and prepare a call"}
        keep={isPriv ? "We keep the record of your request and our reply as the law requires." : undefined} />
      <FormError st={st} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Sending…" : isCall ? "Request a call" : isPriv ? "Send request" : "Send message"}</button></div>
    </form>
  );
}
