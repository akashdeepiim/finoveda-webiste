"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { useCart, type CartItem } from "@/components/Cart";
import { orderAction } from "@/lib/forms";
import type { FormState } from "@/lib/forms-core";
import { Done, Field, FormError, PHONE_HELP, UseNotice } from "@/components/forms/bits";
import Turnstile from "@/components/forms/Turnstile";

const STATES = ["Jammu and Kashmir", "Himachal Pradesh", "Punjab", "Chandigarh", "Uttarakhand", "Haryana", "Delhi", "Rajasthan", "Uttar Pradesh", "Bihar", "Sikkim", "Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram", "Tripura", "Meghalaya",
  "Assam", "West Bengal", "Jharkhand", "Odisha", "Chhattisgarh", "Madhya Pradesh", "Gujarat", "Dadra and Nagar Haveli and Daman and Diu", "Maharashtra", "Karnataka", "Goa", "Lakshadweep", "Kerala", "Tamil Nadu",
  "Puducherry", "Andaman and Nicobar Islands", "Telangana", "Andhra Pradesh", "Ladakh", "Outside India"];
const inr = (n: number) => "₹" + Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 });

export default function Checkout({ gstNote, hasGstin }: { gstNote: string; hasGstin: boolean }) {
  const cart = useCart();
  const [st, setSt] = useState<FormState>({ ok: false });
  const [done, setDone] = useState<{ items: CartItem[]; total: number } | null>(null);
  const [pending, start] = useTransition();
  if (st.ok && done) return (
    <div className="formcard narrowbox stack">
      <Done st={st} title={`Order ${st.ref} recorded`} text="Nothing has been charged. Online payment opens soon; we will email you a payment link, and your downloads follow as soon as payment is confirmed." />
      <div className="tw"><table className="t"><tbody>{done.items.map(c => <tr key={c.type + c.id}><td>{c.name}</td><td className="r">{inr(c.price)}</td></tr>)}<tr><td><b>Total</b></td><td className="r"><b>{inr(done.total)}</b></td></tr></tbody></table></div>
      <p className="xs muted">{gstNote} The total is confirmed from the catalogue when we send your payment link.</p>
      <div className="row"><Link className="btn btn-ghost" href="/store">Visit the store</Link></div>
    </div>
  );
  if (!cart.items.length) return <div className="empty"><h2>Your cart is empty</h2><p>Add a handbook or format first.</p><Link className="btn btn-primary" href="/store" style={{ marginTop: 14 }}>Visit the store</Link></div>;
  const total = cart.items.reduce((s, c) => s + (Number(c.price) || 0), 0);
  const e = st.fields || {}, v = st.values || {};
  const submit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const g = (k: string) => String(fd.get(k) || "");
    const payload = { name: g("name"), email: g("email"), phone: g("phone"), gstin: g("gstin"), address: g("address"), state: g("state"), terms: fd.get("terms") === "on", items: cart.items.map(c => ({ type: c.type, id: c.id })), bot: g("cf-turnstile-response") };
    start(async () => {
      const res = await orderAction(payload);
      if (res.ok) { setDone({ items: cart.items, total }); cart.clear(); }
      setSt({ ...res, values: res.ok ? undefined : Object.fromEntries(Object.entries(payload).filter(([k, x]) => k !== "bot" && typeof x === "string")) as Record<string, string> });
    });
  };
  return (
    <div className="cogrid">
      <form className="formcard form" onSubmit={submit} noValidate>
        <div className="fgrid">
          <Field id="name" label="Name for the invoice" req auto="name" value={v.name} err={e.name} />
          <Field id="email" label="Email" type="email" req auto="email" value={v.email} err={e.email} />
          <Field id="phone" label="Mobile" type="tel" req auto="tel" help={PHONE_HELP} value={v.phone} err={e.phone} />
          {hasGstin ? <Field id="gstin" label="Your GSTIN" help="For a tax invoice in your business name" value={v.gstin} err={e.gstin} /> : null}
          <Field id="address" label="Billing address" type="textarea" req full rows={3} auto="street-address" value={v.address} err={e.address} />
          <Field id="state" label="State or union territory" type="select" req options={STATES} value={v.state} err={e.state} />
        </div>
        <UseNotice purpose="to process and deliver your order, issue your invoice and support you" keep="We keep order records for 8 years from the end of the financial year of the order, as tax law requires." />
        <label className="check"><input type="checkbox" id="terms" name="terms" aria-describedby="terms-err" aria-invalid={e.terms ? true : undefined} /> <span>I have read the <Link href="/legal/terms">Terms of Service</Link>, the <Link href="/legal/refunds">Refund and Cancellation Policy</Link> and the <Link href="/legal/delivery">Delivery of Digital Goods Policy</Link>.</span></label>
        <span className="err" id="terms-err" aria-live="polite">{e.terms || ""}</span>
        <div className="notice warn"><span aria-hidden="true">!</span><div><b>Nothing is charged now.</b> Online payment (UPI, cards, net banking) opens soon. We record your order request and email you a payment link.</div></div>
        <Turnstile reset={st} />
        <FormError st={st} />
        <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Sending…" : "Place order request"}</button></div>
      </form>
      <div className="card cosum"><h2 className="h4">Order summary</h2>
        <ul>{cart.items.map(c => <li key={c.type + c.id}><span className="small">{c.name}</span><b className="num small">{inr(c.price)}</b><button type="button" className="linkbtn xs muted" onClick={() => cart.remove(c.type, c.id)} aria-label={`Remove ${c.name}`}>Remove</button></li>)}</ul>
        <div className="spread totalrow"><b>Total</b><b className="num" style={{ fontSize: 20 }}>{inr(total)}</b></div>
        <p className="xs muted">{gstNote}</p>
      </div>
    </div>
  );
}
