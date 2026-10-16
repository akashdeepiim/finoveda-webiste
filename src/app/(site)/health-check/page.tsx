import { PageHead } from "@/components/Page";
import HealthCheck from "./HealthCheck";
import { SERVICES } from "@/lib/content";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "The free FinoVeda Business Health Check: up to 20 questions, about five minutes, no documents. See three ratings for business health, equity readiness and debt readiness.";
export const metadata = meta({ title: "Free Business Health Check", description: DESC, path: "/health-check" });

export default async function HealthCheckPage() {
  const st = await getSettings();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Free Health Check", path: "/health-check" }]} title="Where do your books, compliance and funding readiness stand?" path="/health-check" description={DESC}
        label="Free Business Health Check" lede="Up to 20 questions and about five minutes, with no documents. We ask for your contact details at the end. You see three ratings on screen; the full scored report comes with onboarding." />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <HealthCheck svcNames={Object.fromEntries(SERVICES.map(s => [s.id, s.name]))} bookingUrl={st.bookingUrl} />
      </section>
    </>
  );
}
