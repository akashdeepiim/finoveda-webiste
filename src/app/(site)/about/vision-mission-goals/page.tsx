import Link from "next/link";
import { PageHead } from "@/components/Page";
import DocToc from "@/components/DocToc";
import { meta } from "@/lib/seo";
import charter from "@content/legal/charter.json";

export const metadata = meta({ title: "Vision, mission, values, goals and objectives", description: charter.description, path: "/about/vision-mission-goals" });

export default function Charter() {
  const path = "/about/vision-mission-goals";
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "Vision, mission and goals", path }]} title="Vision, mission, values, goals and objectives" path={path}
        description={charter.description} type="AboutPage" label="Corporate Charter" lede={charter.description}>
        <p className="doc-meta">{charter.meta}</p>
      </PageHead>
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="doc-layout">
          <aside><DocToc html={charter.toc} label="In this charter" /></aside>
          <article className="prose charter" aria-label="Corporate Charter" dangerouslySetInnerHTML={{ __html: charter.html }} />
        </div>
      </section>
      <section className="wrap sec tight"><p><Link className="textlink" href="/about">About FinoVeda</Link></p></section>
    </>
  );
}
