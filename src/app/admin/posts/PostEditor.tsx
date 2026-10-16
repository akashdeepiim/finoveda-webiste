"use client";
import { useActionState, useRef, useState, useTransition } from "react";
import { importSeedsAction, savePostAction, uploadCoverAction, type ActState } from "@/lib/admin-actions";
import { Msg } from "../bits";

export type PostForm = { id?: string; kind: "blog" | "news"; slug: string; title: string; dek: string; date: string; author: string; tags: string; read_mins: number; body: string; sources: string;
  area: string; news_kind: string; summary: string; source_title: string; source_url: string; cover_url: string; cover_alt: string; status: "draft" | "published" };

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);

export default function PostEditor({ p, canPublish }: { p: PostForm; canPublish: boolean }) {
  const [st, act, pending] = useActionState<ActState, FormData>(savePostAction, {});
  const [slug, setSlug] = useState(p.slug);
  const [touched, setTouched] = useState(!!p.id);
  const [cover, setCover] = useState(p.cover_url);
  const [upMsg, setUpMsg] = useState("");
  const [uploading, startUp] = useTransition();
  const file = useRef<HTMLInputElement>(null);
  const news = p.kind === "news";
  const upload = () => { const f = file.current?.files?.[0]; if (!f) return; const fd = new FormData(); fd.set("file", f); startUp(async () => { const r = await uploadCoverAction(fd); if (r.url) { setCover(r.url); setUpMsg("Uploaded. Describe the image below."); } else setUpMsg(r.error || "Upload failed."); }); };
  return (
    <form action={act} className="formcard form">
      {p.id ? <input type="hidden" name="id" value={p.id} /> : null}
      <input type="hidden" name="kind" value={p.kind} />
      <div className="fgrid">
        <div className="field full"><label htmlFor="title">Title</label><input className="inp" id="title" name="title" defaultValue={p.title} maxLength={200} required onChange={e => { if (!touched) setSlug(slugify(e.target.value)); }} /></div>
        <div className="field"><label htmlFor="slug">Address</label><input className="inp mono" id="slug" name="slug" value={slug} onChange={e => { setTouched(true); setSlug(e.target.value); }} maxLength={120} required aria-describedby="slug-h" /><span className="help" id="slug-h">{news ? `/news#${slug}` : `/blog/${slug}`}. Changing it after publishing breaks old links.</span></div>
        <div className="field"><label htmlFor="date">Date</label><input className="inp" id="date" name="date" type="date" defaultValue={p.date} required /></div>
        {!news ? <>
          <div className="field full"><label htmlFor="dek">Standfirst</label><textarea className="inp" id="dek" name="dek" rows={2} maxLength={400} defaultValue={p.dek} aria-describedby="dek-h" /><span className="help" id="dek-h">One or two sentences under the title. Also used as the page description in search results.</span></div>
          <div className="field"><label htmlFor="tags">Tags</label><input className="inp" id="tags" name="tags" defaultValue={p.tags} aria-describedby="tags-h" /><span className="help" id="tags-h">Comma-separated, for example GST, Income Tax, Company Law, Labour, Payroll, Data Protection, Finance Operations.</span></div>
          <div className="field"><label htmlFor="read_mins">Minutes to read</label><input className="inp" id="read_mins" name="read_mins" type="number" min={1} max={120} defaultValue={p.read_mins} /></div>
          <div className="field"><label htmlFor="author">Author</label><input className="inp" id="author" name="author" defaultValue={p.author} maxLength={120} /></div>
          <div className="field full"><label htmlFor="body">Article</label><textarea className="inp mono editor" id="body" name="body" rows={22} defaultValue={p.body} aria-describedby="body-h" />
            <span className="help" id="body-h">Blank line between paragraphs. <code>## </code> starts a heading, <code>- </code> a bullet, <code>| a | b |</code> a table row (first row is the header), <code>&gt; </code> the closing note.</span></div>
          <div className="field full"><label htmlFor="sources">Sources</label><textarea className="inp mono" id="sources" name="sources" rows={6} defaultValue={p.sources} aria-describedby="src-h" /><span className="help" id="src-h">One per line: <code>Title | https://link</code>.</span></div>
          <div className="field full"><span className="lbl">Cover image <span className="optl">(optional)</span></span>
            <div className="row"><input ref={file} type="file" accept="image/jpeg,image/png,image/webp,image/avif" aria-label="Choose a cover image" /><button type="button" className="btn btn-ghost btn-sm" onClick={upload} disabled={uploading}>{uploading ? "Uploading…" : "Upload"}</button>{cover ? <button type="button" className="linkbtn small" onClick={() => setCover("")}>Remove</button> : null}</div>
            <span className="help" aria-live="polite">{upMsg || "JPEG, PNG, WebP or AVIF, under 4 MB. The site serves it as WebP or AVIF in the right size, and loads it lazily below the fold."}</span>
            <input type="hidden" name="cover_url" value={cover} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {cover ? <img src={cover} alt="" style={{ maxWidth: 320, borderRadius: 12, marginTop: 8 }} /> : null}
          </div>
          <div className="field full"><label htmlFor="cover_alt">Cover image alt text{cover ? "" : <span className="optl"> (needed when there is an image)</span>}</label><input className="inp" id="cover_alt" name="cover_alt" defaultValue={p.cover_alt} maxLength={300} required={!!cover} aria-describedby="alt-h" /><span className="help" id="alt-h">What the image shows, for people who cannot see it.</span></div>
        </> : <>
          <div className="field"><label htmlFor="news_kind">Kind</label><select className="inp" id="news_kind" name="news_kind" defaultValue={p.news_kind || "Regulatory"}><option>Regulatory</option><option>Company</option></select></div>
          <div className="field"><label htmlFor="area">Area</label><select className="inp" id="area" name="area" defaultValue={p.area}><option value="">None</option>{["GST", "Income Tax", "Company Law", "Labour", "Securities", "RBI & FEMA", "Data Protection", "Audit", "Accounting"].map(a => <option key={a}>{a}</option>)}</select></div>
          <div className="field full"><label htmlFor="summary">Summary</label><textarea className="inp" id="summary" name="summary" rows={5} maxLength={2000} defaultValue={p.summary} required /></div>
          <div className="field"><label htmlFor="source_title">Source title</label><input className="inp" id="source_title" name="source_title" defaultValue={p.source_title} maxLength={300} /></div>
          <div className="field"><label htmlFor="source_url">Source link</label><input className="inp" id="source_url" name="source_url" type="url" defaultValue={p.source_url} maxLength={600} placeholder="https://" /></div>
          <input type="hidden" name="read_mins" value="1" />
        </>}
        <div className="field"><label htmlFor="status">Status</label><select className="inp" id="status" name="status" defaultValue={p.status}><option value="draft">Draft</option>{canPublish ? <option value="published">Published</option> : null}</select>{!canPublish ? <span className="help">A manager or above publishes.</span> : null}</div>
      </div>
      <Msg st={st} />
      <div className="row"><button className="btn btn-primary" type="submit" disabled={pending}>{pending ? "Saving…" : "Save"}</button></div>
    </form>
  );
}

export function ImportSeeds() {
  const [st, act, pending] = useActionState<ActState, FormData>(async () => importSeedsAction(), {});
  return <form action={act} className="stack-sm"><div className="row"><button className="btn btn-ghost btn-sm" type="submit" disabled={pending}>{pending ? "Importing…" : "Import the launch articles"}</button></div><Msg st={st} /></form>;
}
