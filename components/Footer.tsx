import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { nav, services } from "@/lib/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top shell">
        <div className="footer-pitch">
          <span className="eyebrow eyebrow--light">Your next financial chapter</span>
          <h2>Bring us the messy folder.<br /><em>Leave with a system.</em></h2>
          <Link className="button button--lime" href="/contact">Start with a free diagnostic <ArrowUpRight size={18} /></Link>
        </div>
        <div className="footer-links">
          <div><p>Explore</p>{nav.map((item) => <Link href={item.href} key={item.href}>{item.label}</Link>)}</div>
          <div><p>Popular</p>{services.slice(0, 5).map((item) => <Link href={`/services/${item.slug}`} key={item.slug}>{item.title}</Link>)}</div>
        </div>
      </div>
      <div className="footer-bottom shell">
        <Logo inverted />
        <p>Financial operations for ambitious Indian startups. <a href="mailto:info@finoveda.com">info@finoveda.com</a></p>
        <div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><span>© {new Date().getFullYear()}</span></div>
      </div>
    </footer>
  );
}
