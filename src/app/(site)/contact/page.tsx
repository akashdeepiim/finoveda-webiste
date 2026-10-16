import Link from "next/link";
import { PageHead } from "@/components/Page";
import ContactForm from "@/components/forms/ContactForm";
import { svc } from "@/lib/content";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";
import Direct from "@/components/ContactDirect";
import grievance from "@content/legal/grievance.json";

const DESC = "Contact FinoVeda: ask about a service, the platform or the store, book a call, or reach the Grievance Officer. We usually reply within one working day.";
export const metadata = meta({ title: "Contact FinoVeda", description: DESC, path: "/contact" });

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const st = await getSettings();
  const s = svc(String((await searchParams).service || ""));
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} title="Talk to FinoVeda" path="/contact" description={DESC} type="ContactPage"
        lede={s ? `Ask about ${s.name.toLowerCase()}. We usually reply within one working day.` : "Ask about a service, the platform or the store. We usually reply within one working day."} />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="formgrid">
          <div className="formcard"><ContactForm service={s?.id} serviceName={s?.name} /></div>
          <Direct st={st} />
        </div>
      </section>
      <section className="wrap sec tight">
        <div className="grievance-wrap" dangerouslySetInnerHTML={{ __html: grievance.html }} />
        <p className="small muted" style={{ marginTop: 14 }}>To ask for a copy of your data, a correction or erasure, or to withdraw consent, you can also use the <Link href="/contact/privacy-request">privacy request form</Link>.</p>
      </section>
    </>
  );
}
