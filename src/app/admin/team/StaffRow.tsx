"use client";
import { useActionState } from "react";
import { setStaffAction, type ActState } from "@/lib/admin-actions";

const LEVELS: [string, string][] = [["pending", "Awaiting access"], ["assistant", "Assistant"], ["manager", "Manager"], ["partner", "Partner"], ["itadmin", "IT admin"]];
export default function StaffRow({ m, self }: { m: { id: string; email: string; name: string; role: string; active: boolean; since: string }; self: boolean }) {
  const [st, act, pending] = useActionState<ActState, FormData>(setStaffAction, {});
  const f = `sf-${m.id}`;
  return (
    <tr>
      <td><b>{m.name || "—"}</b>{self ? <span className="chip line" style={{ marginLeft: 8 }}>You</span> : null}<br /><span className="xs muted">{m.email} · since {m.since}</span></td>
      <td><form id={f} action={act}><input type="hidden" name="id" value={m.id} /><label className="sr" htmlFor={`${f}-r`}>Level for {m.email}</label><select className="inp" id={`${f}-r`} name="role" defaultValue={m.role} style={{ minWidth: 170 }}>{LEVELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></form></td>
      <td><label className="check" style={{ alignItems: "center" }}><input form={f} type="checkbox" name="active" defaultChecked={m.active} /> <span className="sr">Active</span></label></td>
      <td className="r"><button form={f} className="btn btn-ghost btn-sm" type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</button><div className="xs" aria-live="polite" style={{ color: st.error ? "var(--bad)" : "var(--muted)" }}>{st.error || st.info || ""}</div></td>
    </tr>
  );
}
