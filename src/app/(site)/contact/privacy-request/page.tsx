import Link from "next/link";
import { PageHead } from "@/components/Page";
import ContactForm from "@/components/forms/ContactForm";
import { meta } from "@/lib/seo";

const DESC = "Ask FinoVeda for a summary of your personal data, a correction or erasure, or withdraw a consent you gave. We acknowledge within 2 working days and reply within 30 days.";
export const metadata = meta({ title: "Privacy requests", description: DESC, path: "/contact/privacy-request" });

export default function PrivacyRequest() {
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }, { name: "Privacy requests", path: "/contact/privacy-request" }]} title="Privacy requests" path="/contact/privacy-request" description={DESC} type="ContactPage"
        lede="Ask for a summary of your data, a correction or erasure, or withdraw a consent you gave. We acknowledge within 2 working days and reply within 30 days, and never later than 90 days." />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="formgrid">
          <div className="formcard"><ContactForm mode="privacy" /></div>
          <div className="stack-lg">
            <div className="card"><h2 className="h4">Your rights</h2><p className="muted" style={{ marginTop: 8 }}>How to exercise them, how we confirm it is you, and what to do if you are not satisfied are set out in the <Link href="/legal/privacy#s10-how-to-exercise-your-rights">Privacy Policy, section 10</Link>.</p></div>
            <div className="card"><h2 className="h4">Write to the Grievance Officer</h2><p className="muted" style={{ margin: "8px 0 14px" }}>You can also write directly. Put “Data request” in the subject line.</p><Link className="btn btn-ghost btn-sm" href="/contact#grievance-officer">Grievance Officer details</Link></div>
            <div className="card"><h2 className="h4">Newsletter</h2><p className="muted" style={{ marginTop: 8 }}>To stop the newsletter, choose “Privacy request or withdraw consent” and tell us the email address, and we stop it.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}
