"use client";
import { useActionState, useState, useTransition } from "react";
import { addNoteAction, setStatusAction, type ActState } from "@/lib/admin-actions";

export function StatusSelect({ id, kind, value, options }: { id: string; kind: string; value: string; options: string[] }) {
  const [v, setV] = useState(value);
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();
  return (
    <div className="row">
      <label className="sr" htmlFor="stsel">Status</label>
      <select id="stsel" className="inp" style={{ width: "auto" }} value={v} disabled={pending} onChange={e => { const nv = e.target.value; setV(nv); start(async () => { const r = await setStatusAction(id, kind, nv); setMsg(r.error || r.info || ""); if (r.error) setV(value); }); }}>
        {[...new Set([value, ...options])].map(o => <option key={o}>{o}</option>)}
      </select>
      <span className="xs muted" aria-live="polite">{pending ? "Saving…" : msg}</span>
    </div>
  );
}

export function NoteForm({ id }: { id: string }) {
  const [st, act, pending] = useActionState<ActState, FormData>(addNoteAction, {});
  return (
    <form action={act} className="stack-sm" style={{ marginTop: 14 }} key={st.ok ? Math.random() : "n"}>
      <input type="hidden" name="id" value={id} />
      <label className="sr" htmlFor="note">Add a note</label>
      <textarea id="note" name="text" className="inp" rows={3} placeholder="Add a note for the team" maxLength={4000} />
      <div className="row"><button className="btn btn-primary btn-sm" type="submit" disabled={pending}>{pending ? "Saving…" : "Add note"}</button><span className="xs muted" aria-live="polite">{st.error || ""}</span></div>
    </form>
  );
}

export function Msg({ st }: { st: ActState }) {
  return st.error ? <div className="notice bad" role="alert"><span aria-hidden="true">!</span><div>{st.error}</div></div> : st.info ? <div className="notice good" role="status"><span aria-hidden="true">✓</span><div>{st.info}</div></div> : null;
}
