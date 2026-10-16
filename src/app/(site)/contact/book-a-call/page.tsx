import { PageHead } from "@/components/Page";
import ContactForm from "@/components/forms/ContactForm";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";
import Direct from "@/components/ContactDirect";

const DESC = "Book a call with FinoVeda. Tell us which days and times suit you; we confirm a slot by email, usually within one working day.";
export const metadata = meta({ title: "Book a call", description: DESC, path: "/contact/book-a-call" });

export default async function BookCall() {
  const st = await getSettings();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }, { name: "Book a call", path: "/contact/book-a-call" }]} title="Book a call" path="/contact/book-a-call" description={DESC} type="ContactPage"
        lede="Tell us when suits you. We confirm a slot by email, usually within one working day." />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="formgrid">
          <div className="formcard"><ContactForm mode="call" /></div>
          <Direct st={st} />
        </div>
      </section>
    </>
  );
}
