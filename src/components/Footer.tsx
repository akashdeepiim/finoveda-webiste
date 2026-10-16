import Link from "next/link";
import { S } from "@/lib/content";
import type { Settings } from "@/lib/settings";
import Newsletter from "./Newsletter";
import ThemeSwitch from "./ThemeSwitch";

const LEGAL = [["/legal/privacy", "Privacy Policy"], ["/legal/terms", "Terms of Service"], ["/legal/cookies", "Cookie Policy"], ["/legal/disclaimer", "Disclaimer"], ["/legal/data-protection", "Data Protection Policy"], ["/legal/refunds", "Refund & Cancellation"], ["/legal/delivery", "Delivery of Digital Goods"], ["/contact#grievance-officer", "Grievance Officer"]];

export default function Footer({ st, logo }: { st: Settings; logo: string }) {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link href="/" aria-label="FinoVeda home" className="brand"><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: logo }} /></Link>
            <p className="tag">{st.tagline}</p>
            <p className="addr">{st.company}<br />CIN {st.cin}<br />{st.office}{st.gstin ? <><br />GSTIN {st.gstin}</> : null}</p>
            <p className="addr"><a href={`mailto:${st.email}`}>{st.email}</a><br /><a href={`tel:${st.mobile.replace(/\s/g, "")}`}>{st.mobile}</a><br /><a href={`tel:${st.phone.replace(/\s/g, "")}`}>{st.phone}</a></p>
            <Newsletter />
          </div>
          <nav aria-labelledby="f-svc"><h2 id="f-svc">Services</h2><ul>{S.families.map(f => <li key={f.id}><Link href={`/services#${f.id}`}>{f.name}</Link></li>)}<li><Link href="/services">All services</Link></li></ul></nav>
          <nav aria-labelledby="f-res"><h2 id="f-res">Resources</h2><ul>
            <li><Link href="/health-check">Free Health Check</Link></li><li><Link href="/law-library">Law library</Link></li><li><Link href="/blog">Blog</Link></li><li><Link href="/news">News</Link></li>
            <li><Link href="/store">Handbooks</Link></li><li><Link href="/store/formats">Formats</Link></li><li><Link href="/how-we-work">How we work</Link></li></ul></nav>
          <nav aria-labelledby="f-co"><h2 id="f-co">Company</h2><ul>
            <li><Link href="/why-finoveda">Why FinoVeda</Link></li><li><Link href="/about">About</Link></li><li><Link href="/about/vision-mission-goals">Vision, mission and goals</Link></li>
            <li><Link href="/careers">Careers</Link></li><li><Link href="/for-professional-firms">For professional firms</Link></li><li><Link href="/contact">Contact</Link></li><li><Link href="/sign-in">Client and staff sign in</Link></li></ul></nav>
          <nav aria-labelledby="f-legal"><h2 id="f-legal">Legal</h2><ul>
            {LEGAL.map(([h, l]) => <li key={h}><Link href={h}>{l}</Link></li>)}
            <li><button type="button" className="linkbtn" data-fv-cookie-settings>Cookie settings</button></li></ul>
            <h2 style={{ marginTop: 24 }} id="f-theme">Theme</h2><ThemeSwitch />
          </nav>
        </div>
        <div className="legal">
          <span>FinoVeda is not a firm of Chartered Accountants. Attest and certification work is carried out by independent licensed professionals.</span>
          <span>&copy; 2026 {st.company}. Law library pages state the law as at the date shown and are general information, not advice.</span>
        </div>
      </div>
    </footer>
  );
}
