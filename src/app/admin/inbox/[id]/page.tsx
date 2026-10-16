import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { can, currentStaff } from "@/lib/supabase";
import { deleteSubmissionAction } from "@/lib/admin-actions";
import { KIND_LABEL, STATUSES, when } from "../../kinds";
import { NoteForm, StatusSelect } from "../../bits";

const LABELS: Record<string, string> = { company: "Business", topic: "Topic", message: "Message", when: "Preferred times", service: "Service", firm: "Firm", type: "Type", reg: "Registration", city: "City", areas: "Work they sign",
  role: "Area", experience: "Experience", qualification: "Qualification", note: "Note", country: "Country", contact_me: "Asked to be contacted", gstin: "GSTIN", address: "Billing address", state: "State", total: "Total" };

export default async function Submission({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const c = (await currentStaff())!; const s = c.staff!;
  const { data: r } = await c.db.from("submissions").select("*").eq("id", id).maybeSingle();
  if (!r) notFound();
  const { data: notes } = await c.db.from("submission_notes").select("id,text,created_at,author").eq("submission_id", id).order("created_at");
  const { data: team } = await c.db.from("staff").select("id,name,email");
  const who = (uid: string) => { const t = (team || []).find(x => x.id === uid); return t?.name || t?.email || "A colleague"; };
  const d = (r.data || {}) as Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any
  let cvUrl = "";
  if (d.cv && can(s, "apps")) { const { data: u } = await c.db.storage.from("applications").createSignedUrl(d.cv, 300, { download: true }); cvUrl = u?.signedUrl || ""; }
  const plainRows = Object.entries(d).filter(([k, v]) => !["answers", "result", "items", "cv"].includes(k) && v !== "" && v != null);
  return (
    <div className="stack-lg">
      <p className="small"><Link href={`/admin/inbox?kind=${r.kind}`}>← {KIND_LABEL[r.kind] || r.kind}</Link></p>
      <div className="spread"><div><h1 className="h2">{r.name || r.email}</h1><p className="small muted"><span className="mono">{r.ref}</span> · {KIND_LABEL[r.kind]} · received {when(r.created_at)}</p></div>
        {can(s, "status") ? <StatusSelect id={r.id} kind={r.kind} value={r.status} options={STATUSES[r.kind] || ["New"]} /> : <span className="chip">{r.status}</span>}</div>
      <div className="grid2">
        <div className="card"><h2 className="h4">Contact</h2><dl className="kv" style={{ marginTop: 12 }}>
          <dt>Email</dt><dd><a href={`mailto:${r.email}`}>{r.email}</a></dd>{r.phone ? <><dt>Phone</dt><dd><a href={`tel:${r.phone}`}>{r.phone}</a></dd></> : null}
          {plainRows.map(([k, v]) => <Fragment key={k}><dt>{LABELS[k] || k}</dt><dd style={{ whiteSpace: "pre-wrap" }}>{typeof v === "boolean" ? (v ? "Yes" : "No") : k === "total" ? `₹${Number(v).toLocaleString("en-IN")}` : String(v)}</dd></Fragment>)}
          {cvUrl ? <><dt>CV</dt><dd><a href={cvUrl}>Download the CV</a> <span className="xs muted">(link works for 5 minutes)</span></dd></> : null}
        </dl></div>
        <div className="card"><h2 className="h4">Basis and consent</h2><pre className="pre small">{JSON.stringify(r.consent, null, 2)}</pre></div>
      </div>
      {d.result ? <div className="card"><h2 className="h4">Health Check bands</h2><dl className="kv" style={{ marginTop: 12 }}>
        <dt>Business health</dt><dd>{d.result.health}</dd><dt>Equity readiness</dt><dd>{d.result.equity}</dd><dt>Debt readiness</dt><dd>{d.result.debt}</dd>
        {(d.result.pillars || []).map((p: { name: string; band: string }) => <Fragment key={p.name}><dt>{p.name}</dt><dd>{p.band || "No answers"}</dd></Fragment>)}
        <dt>Biggest gaps</dt><dd>{(d.result.gaps || []).join(", ") || "None"}</dd>{d.result.note ? <><dt>Note</dt><dd>{d.result.note}</dd></> : null}<dt>Rule packs</dt><dd className="mono small">{d.result.pack}</dd>
      </dl><details style={{ marginTop: 14 }}><summary className="small">Answers as given</summary><pre className="pre small">{JSON.stringify(d.answers, null, 2)}</pre></details></div> : null}
      {d.items ? <div className="card"><h2 className="h4">Order</h2><div className="tw" style={{ marginTop: 12 }}><table className="t"><tbody>{(d.items as { name: string; price: number; type: string; id: string }[]).map(i => <tr key={i.type + i.id}><td>{i.name}<br /><span className="xs muted mono">{i.type} · {i.id}</span></td><td className="r">₹{Number(i.price).toLocaleString("en-IN")}</td></tr>)}
        <tr><td><b>Total</b></td><td className="r"><b>₹{Number(d.total || 0).toLocaleString("en-IN")}</b></td></tr></tbody></table></div><p className="xs muted" style={{ marginTop: 8 }}>Prices were taken from the catalogue on the server when the order was placed.</p></div> : null}
      <div className="card"><h2 className="h4">Notes</h2>
        <ol className="notes">{(notes || []).map(n => <li key={n.id}><p style={{ whiteSpace: "pre-wrap" }}>{n.text}</p><span className="xs muted">{who(n.author)} · {when(n.created_at)}</span></li>)}</ol>
        {can(s, "note") ? <NoteForm id={r.id} /> : null}
      </div>
      {can(s, "delete") ? <form action={deleteSubmissionAction} className="row"><input type="hidden" name="id" value={r.id} /><button className="btn btn-ghost btn-sm danger" type="submit">Delete this record{d.cv ? " and the CV" : ""}</button><span className="xs muted">For erasure requests and the end of the retention period. This cannot be undone.</span></form> : null}
    </div>
  );
}
