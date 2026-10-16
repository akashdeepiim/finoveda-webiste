import Link from "next/link";
import { PageHead, Cta } from "@/components/Page";
import { S } from "@/lib/content";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "About FINOVEDA PRIVATE LIMITED: what the name means, how the company is set up, what it holds to, and its registered company details.";
export const metadata = meta({ title: "About FinoVeda", description: DESC, path: "/about" });

export default async function About() {
  const st = await getSettings();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} title="Finance, By The Book." path="/about" description={DESC} type="AboutPage" label="About FinoVeda" lede={S.about.vision} />
      <section className="wrap sec tight"><div className="grid2 gap-lg">
        <div className="stack"><h2 className="h3">What the name means</h2><p className="lead">{S.about.meaning}</p></div>
        <div className="stack"><h2 className="h3">How we are set up</h2><p>{S.about.how}</p></div>
      </div></section>
      <section className="wrap sec tight">
        <div className="sec-head"><h2 className="h2">What we hold to</h2></div>
        <ol className="values">{S.values.map((v, i) => <li key={v.title}><span className="mono vn">{String(i + 1).padStart(2, "0")}</span><h3>{v.title}</h3><p>{v.text}</p></li>)}</ol>
        <p style={{ marginTop: 26 }}><Link className="textlink" href="/about/vision-mission-goals">Our vision, mission, values, goals and objectives</Link></p>
      </section>
      <section className="wrap sec tight">
        <h2 className="h3" style={{ marginBottom: 18 }}>Company details</h2>
        <div className="card"><dl className="kv">
          <dt>Legal name</dt><dd>{st.company}</dd><dt>CIN</dt><dd className="mono">{st.cin}</dd>
          <dt>Incorporated</dt><dd>{st.incorporated}, under the Companies Act, 2013</dd>
          <dt>Registered office</dt><dd>{st.office}</dd>{st.gstin ? <><dt>GSTIN</dt><dd className="mono">{st.gstin}</dd></> : null}
          <dt>Email</dt><dd><a href={`mailto:${st.email}`}>{st.email}</a></dd><dt>Phone</dt><dd>{st.mobile}, {st.phone}</dd><dt>Website</dt><dd>{st.website}</dd>
        </dl></div>
      </section>
      <Cta title="Work with us, or join us." text="Clients start with the Free Health Check. Professionals can join the team, or register a firm for independent engagements.">
        <Link className="btn btn-mint" href="/health-check">Free Health Check</Link><Link className="btn btn-ghost-light" href="/careers">Careers</Link><Link className="btn btn-ghost-light" href="/for-professional-firms">For professional firms</Link>
      </Cta>
    </>
  );
}
