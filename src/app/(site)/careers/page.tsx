import { PageHead, JsonLd } from "@/components/Page";
import { Ticks } from "@/components/ui";
import ApplicationForm from "@/components/forms/ApplicationForm";
import { S } from "@/lib/content";
import { getJobs } from "@/lib/posts";
import { meta, ORG_ID } from "@/lib/seo";

const DESC = "Careers at FinoVeda: accountants, tax and compliance specialists, and people who like clean data. See open roles or send an open application.";
export const metadata = meta({ title: "Careers at FinoVeda", description: DESC, path: "/careers" });
export const revalidate = 3600;

const paras = (b: unknown): string[] => Array.isArray(b) ? b.map(x => typeof x === "string" ? x : (x as { x?: string })?.x || "").filter(Boolean) : typeof b === "string" ? b.split(/\n{2,}/).filter(Boolean) : [];

export default async function Careers() {
  const jobs = await getJobs();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Careers", path: "/careers" }]} title="We're building the team" path="/careers" description={DESC} lede={S.careers.intro} label="Careers" />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="formgrid rev">
          <div className="stack-lg">
            <div><h2 className="h3" style={{ marginBottom: 16 }}>How we work</h2><Ticks list={S.careers.how} /></div>
            <div><h2 className="h3" style={{ marginBottom: 16 }}>Open roles</h2>
              {jobs.length ? <div className="stack">{jobs.map(j => (
                <article className="card job" key={j.slug} id={j.slug}>
                  <div className="spread"><h3 className="h4">{j.title}</h3><span className="chip">{j.kind || "Full time"}</span></div>
                  <p className="small muted">{[j.team, j.location].filter(Boolean).join(" · ")}</p>
                  {j.summary ? <p>{j.summary}</p> : null}
                  {paras(j.body).map((p, i) => <p key={i} className="muted">{p}</p>)}
                </article>
              ))}
                <JsonLd data={jobs.map(j => ({ "@context": "https://schema.org", "@type": "JobPosting", title: j.title, description: [j.summary, ...paras(j.body)].filter(Boolean).join("\n\n") || j.title,
                  hiringOrganization: { "@id": ORG_ID, name: "FINOVEDA PRIVATE LIMITED" }, employmentType: /part/i.test(j.kind) ? "PART_TIME" : /contract|intern/i.test(j.kind) ? "CONTRACTOR" : "FULL_TIME",
                  jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: j.location || "Delhi", addressCountry: "IN" } }, datePosted: String(j.created_at || "").slice(0, 10) })) as unknown as Record<string, unknown>[]} />
              </div> : <div className="empty"><h3>No open roles listed right now</h3><p>Send an open application. We read every one and keep it for 12 months from our decision.</p></div>}
            </div>
          </div>
          <div className="formcard"><h2 className="h3" style={{ marginBottom: 20 }}>{jobs.length ? "Apply" : "Open application"}</h2><ApplicationForm roles={jobs.map(j => j.title)} /></div>
        </div>
      </section>
    </>
  );
}
