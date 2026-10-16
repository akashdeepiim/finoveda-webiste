import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import { NewsRow } from "@/components/ui";
import NewsletterBand from "@/components/NewsletterBand";
import { getPosts, type Post } from "@/lib/posts";
import { meta } from "@/lib/seo";

const DESC = "Dated regulatory changes that affect businesses in India, each with a link to the source, and news from FinoVeda.";
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const areaOf = (n: Post) => n.newsKind === "Company" ? "FinoVeda" : (n.area || "News");

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ area?: string }> }): Promise<Metadata> {
  const ar = String((await searchParams).area || "");
  return meta({ title: "News: regulatory changes for Indian businesses", description: DESC, path: "/news", noindex: !!ar });
}

export default async function News({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  const items = await getPosts("news");
  const ar = String((await searchParams).area || "");
  const areas = [...new Set(items.map(areaOf))];
  const list = ar && areas.includes(ar) ? items.filter(n => areaOf(n) === ar) : items;
  const groups = new Map<string, Post[]>();
  for (const n of list) { const d = new Date(n.date + "T00:00:00"); const k = isNaN(+d) ? "Undated" : `${MONTH[d.getMonth()]} ${d.getFullYear()}`; groups.set(k, [...(groups.get(k) || []), n]); }
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "News", path: "/news" }]} title="News" path="/news" description={DESC} type="CollectionPage"
        lede="Dated regulatory changes that affect businesses in India, with a link to the source, and news from FinoVeda." />
      <section className="wrap"><nav className="pills" aria-label="Area">
        <Link className="pill" href="/news" aria-current={!ar ? "page" : undefined}>All</Link>
        {areas.map(t => <Link key={t} className="pill" href={`/news?area=${encodeURIComponent(t)}`} aria-current={ar === t ? "page" : undefined}>{t}</Link>)}
      </nav></section>
      <section className="wrap sec tight"><div className="article">
        <div>{groups.size ? [...groups].map(([k, v]) => <section key={k} aria-labelledby={`m-${k.replace(/\s/g, "")}`}><h2 className="h4 monthh" id={`m-${k.replace(/\s/g, "")}`}>{k}</h2>{v.map(n => <NewsRow key={n.slug} n={n} />)}</section>)
          : <div className="empty"><h3>No news in this area yet</h3></div>}</div>
        <aside className="aside">
          <NewsletterBand compact />
          <div className="asidecard"><h2 className="asideh">The law behind the news</h2><p className="small muted" style={{ margin: "6px 0 12px" }}>Reference pages for each area, stated as at a date.</p><Link className="btn btn-ghost btn-sm" href="/law-library">Open the law library</Link></div>
        </aside>
      </div></section>
    </>
  );
}
