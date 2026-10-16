import Link from "next/link";
import { breadcrumbs, ldJson, webpage, type Crumb } from "@/lib/seo";

export function Crumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb"><ol>
      {items.map((c, i) => <li key={i}>{c.path && i < items.length - 1 ? <Link href={c.path}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}</li>)}
    </ol></nav>
  );
}

export function JsonLd({ data }: { data: unknown[] | Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(data) }} />;
}

/** Page head: breadcrumbs, the page's only H1, and a lede; also writes the WebPage and BreadcrumbList JSON-LD. */
export function PageHead({ crumbs, title, lede, label, children, path, description, type, extraLd }: {
  crumbs: Crumb[]; title: React.ReactNode; lede?: React.ReactNode; label?: string; children?: React.ReactNode;
  path: string; description: string; type?: string; extraLd?: Record<string, unknown>[];
}) {
  const name = typeof title === "string" ? title : crumbs[crumbs.length - 1]?.name || "";
  return (
    <section className="wrap phead">
      <Crumbs items={crumbs} />
      {label && <span className="label">{label}</span>}
      <h1 className="h1p">{title}</h1>
      {lede && <p className="lead">{lede}</p>}
      {children}
      <JsonLd data={[webpage({ path, name, description, type, crumbs }), ...(extraLd || [])]} />
    </section>
  );
}

export function Cta({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="wrap sec tight"><div className="plate cta">
      <div className="stack"><h2 className="h2">{title}</h2><p className="lead" style={{ color: "var(--on-navy-mute)" }}>{text}</p></div>
      <div className="row">{children}</div>
    </div></section>
  );
}

export { breadcrumbs };
