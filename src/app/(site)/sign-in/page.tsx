import Link from "next/link";
import { PageHead } from "@/components/Page";
import { Ticks } from "@/components/ui";
import StaffAuth from "./StaffAuth";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "Sign in to FinoVeda. Clients go to their portal at app.finoveda.com; staff open the website back office.";
export const metadata = meta({ title: "Sign in", description: DESC, path: "/sign-in" });

export default async function SignIn({ searchParams }: { searchParams: Promise<{ as?: string; link?: string }> }) {
  const sp = await searchParams;
  const staff = sp.as === "staff";
  const st = await getSettings();
  const portal = /^https:\/\//.test(st.portalUrl) ? st.portalUrl : "https://app.finoveda.com";
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Sign in", path: "/sign-in" }]} title="Sign in" path="/sign-in" description={DESC} lede="Clients go to their FinoVeda portal. Staff open the website back office." />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="signin">
          <div className="formcard">
            <nav className="tabs" aria-label="Who is signing in"><Link href="/sign-in" aria-current={!staff ? "page" : undefined}>Client</Link><Link href="/sign-in?as=staff" aria-current={staff ? "page" : undefined}>Staff</Link></nav>
            {staff ? <StaffAuth expired={sp.link === "expired"} /> : (
              <div className="stack">
                <p className="muted">Your books, records checklist, reports, questions and add-ons live in your portal. You sign in there with your email and a one-time code.</p>
                <div className="row"><a className="btn btn-primary" href={portal}>Continue to the portal</a><Link className="small" href="/contact">Trouble signing in?</Link></div>
                <p className="xs muted">The portal is at {portal.replace(/^https:\/\//, "")}.</p>
              </div>
            )}
          </div>
          <div className="plate signplate">
            <h2 className="h3">{staff ? "The back office" : "Your portal"}</h2>
            <Ticks list={staff ? ["Health Check leads, enquiries and calls", "Job applications and professional firms", "Store orders and newsletter subscribers", "Blog, news, careers and site settings"] : ["Upload records against your monthly checklist", "See what we posted and answer questions", "Read MIS and statements for closed months", "Ask for modules and add-ons"]} />
            <p className="small">{staff ? "Rights follow your level: assistant, manager, partner or IT admin." : <>New to FinoVeda? Start with the <Link href="/health-check">Free Health Check</Link>.</>}</p>
          </div>
        </div>
      </section>
    </>
  );
}
