import { PageHead } from "@/components/Page";
import Icon from "@/components/Icon";
import { Ticks } from "@/components/ui";
import PartnerForm from "@/components/forms/PartnerForm";
import { S } from "@/lib/content";
import { meta } from "@/lib/seo";

const DESC = "For CA, CS and CMA firms, registered valuers and advocates who perform and sign the work the law reserves to them, on FinoVeda's prepared data. Register your interest.";
export const metadata = meta({ title: "For CA, CS and CMA firms, valuers and advocates", description: DESC, path: "/for-professional-firms" });

export default function Partners() {
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "For professional firms", path: "/for-professional-firms" }]} title="For CA, CS and CMA firms, valuers and advocates" path="/for-professional-firms" description={DESC}
        lede={S.partners.intro} label="Independent professionals" />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}>
        <div className="formgrid rev">
          <div className="stack-lg">
            <div><h2 className="h3" style={{ marginBottom: 16 }}>How it works</h2><Ticks list={S.partners.points} icon="handshake" /></div>
            <div className="notice"><Icon name="info" /><div>FinoVeda does not share in professional fees and does not solicit work on behalf of any firm. Your professional rules apply to your firm in full.</div></div>
          </div>
          <div className="formcard"><h2 className="h3" style={{ marginBottom: 20 }}>Register your interest</h2><PartnerForm /></div>
        </div>
      </section>
    </>
  );
}
