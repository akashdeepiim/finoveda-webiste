import Link from "next/link";
import type { Metadata } from "next";
import { PageHead } from "@/components/Page";
import { PostCard } from "@/components/ui";
import NewsletterBand from "@/components/NewsletterBand";
import { getPosts } from "@/lib/posts";
import { meta } from "@/lib/seo";

const DESC = "Plain-English articles on the law and practice of running a business's finances in India: GST, income tax, company law, labour codes, data protection and finance operations.";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ tag?: string }> }): Promise<Metadata> {
  const tag = String((await searchParams).tag || "");
  return meta({ title: "Blog", description: DESC, path: "/blog", noindex: !!tag });
}

export default async function Blog({ searchParams }: { searchParams: Promise<{ tag?: string }> }) {
  const posts = await getPosts("blog");
  const tag = String((await searchParams).tag || "");
  const tags = [...new Set(posts.flatMap(p => p.tags))];
  const list = tag && tags.includes(tag) ? posts.filter(p => p.tags.includes(tag)) : posts;
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} title="Blog" path="/blog" description={DESC} type="CollectionPage"
        lede="Plain-English articles on the law and practice of running a business's finances, written by the FinoVeda team." />
      <section className="wrap"><nav className="pills" aria-label="Topic">
        <Link className="pill" href="/blog" aria-current={!tag ? "page" : undefined}>All</Link>
        {tags.map(t => <Link key={t} className="pill" href={`/blog?tag=${encodeURIComponent(t)}`} aria-current={tag === t ? "page" : undefined}>{t}</Link>)}
      </nav></section>
      <section className="wrap sec tight"><h2 className="sr">Articles</h2>
        {list.length ? <div className="postgrid">{list.map((p, i) => <PostCard key={p.slug} p={p} lead={i === 0 && !tag} />)}</div>
          : <div className="empty"><h3>No articles yet</h3><p>New articles appear here as the team publishes them.</p></div>}
      </section>
      <NewsletterBand />
    </>
  );
}
