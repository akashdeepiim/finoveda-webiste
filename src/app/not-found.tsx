import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: { absolute: "Page not found | FinoVeda" }, description: "The page you asked for is not on finoveda.com.", robots: { index: false, follow: true } };

/* The custom 404: the ledger has no entry for this address. */
export default function NotFound() {
  return (
    <div className="page">
      <section className="wrap nf">
        <div className="nf-ledger" aria-hidden="true">
          <div className="nf-row h"><span>Folio</span><span>Particulars</span><span>Dr</span><span>Cr</span></div>
          <div className="nf-row"><span>404</span><span>Page requested</span><span>1</span><span /></div>
          <div className="nf-row"><span>404</span><span>Page found</span><span /><span>0</span></div>
          <div className="nf-row t"><span /><span>Difference</span><span>1</span><span /></div>
        </div>
        <div className="stack">
          <span className="label">Error 404</span>
          <h1 className="h1p">That page is not here.</h1>
          <p className="lead">The link may be old, or the address mistyped. Our pages moved when the site was rebuilt; most old addresses forward on their own.</p>
          <div className="row"><Link className="btn btn-primary" href="/">Home</Link><Link className="btn btn-ghost" href="/services">Services</Link><Link className="btn btn-ghost" href="/law-library">Law library</Link><Link className="btn btn-ghost" href="/contact">Contact</Link></div>
          <form className="search" role="search" action="/law-library" method="get" style={{ marginTop: 10, maxWidth: 560 }}>
            <label className="sr" htmlFor="nfq">Search the law library</label><input id="nfq" name="q" type="search" placeholder="Search the law library" autoComplete="off" /><button className="btn btn-primary btn-sm" type="submit">Search</button>
          </form>
        </div>
      </section>
    </div>
  );
}
