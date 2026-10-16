"use client";
import { useActionState } from "react";
import { saveJobAction, type ActState } from "@/lib/admin-actions";
import { Msg } from "../bits";

type J = { id: string; slug: string; title: string; team: string; location: string; kind: string; summary: string; body: string; status: string };
export default function JobForm({ j }: { j?: J }) {
  const [st, act, pending] = useActionState<ActState, FormData>(saveJobAction, {});
  return (
    <form action={act} className="formcard form">
      {j ? <input type="hidden" name="id" value={j.id} /> : null}
      <div className="fgrid">
        <div className="field"><label htmlFor="jt">Title</label><input className="inp" id="jt" name="title" defaultValue={j?.title} required maxLength={160} /></div>
        <div className="field"><label htmlFor="js">Slug</label><input className="inp mono" id="js" name="slug" defaultValue={j?.slug} required maxLength={120} placeholder="gst-associate" /></div>
        <div className="field"><label htmlFor="jtm">Team</label><input className="inp" id="jtm" name="team" defaultValue={j?.team} maxLength={120} /></div>
        <div className="field"><label htmlFor="jl">Location</label><input className="inp" id="jl" name="location" defaultValue={j?.location} maxLength={120} placeholder="Delhi" /></div>
        <div className="field"><label htmlFor="jk">Type</label><select className="inp" id="jk" name="kind" defaultValue={j?.kind || "Full time"}><option>Full time</option><option>Part time</option><option>Contract</option><option>Internship</option></select></div>
        <div className="field"><label htmlFor="jst">Status</label><select className="inp" id="jst" name="status" defaultValue={j?.status || "draft"}><option value="draft">Draft</option><option value="open">Open</option><option value="closed">Closed</option></select></div>
        <div className="field full"><label htmlFor="jsu">Summary</label><textarea className="inp" id="jsu" name="summary" rows={2} defaultValue={j?.summary} maxLength={1000} /></div>
        <div className="field full"><label htmlFor="jb">Description</label><textarea className="inp" id="jb" name="body" rows={8} defaultValue={j?.body} maxLength={20000} aria-describedby="jb-h" /><span className="help" id="jb-h">A blank line between paragraphs.</span></div>
      </div>
      <Msg st={st} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save role"}</button></div>
    </form>
  );
}
