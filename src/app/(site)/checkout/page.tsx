import { PageHead } from "@/components/Page";
import Checkout from "./Checkout";
import { gstNote } from "@/lib/store-view";
import { meta } from "@/lib/seo";
import { getSettings } from "@/lib/settings";

const DESC = "Checkout for FinoVeda handbooks and formats. Billing details for your invoice; downloads follow once payment is confirmed.";
export const metadata = meta({ title: "Checkout", description: DESC, path: "/checkout", noindex: true });

export default async function CheckoutPage() {
  const st = await getSettings();
  return (
    <>
      <PageHead crumbs={[{ name: "Home", path: "/" }, { name: "Store", path: "/store" }, { name: "Checkout", path: "/checkout" }]} title="Checkout" path="/checkout" description={DESC}
        lede="Billing details for your invoice. Downloads arrive by email and in your account once payment is confirmed." />
      <section className="wrap sec tight" style={{ paddingTop: 0 }}><Checkout gstNote={gstNote(st.gstin)} hasGstin={!!st.gstin} /></section>
    </>
  );
}
