import { can, currentStaff } from "@/lib/supabase";
import { getSettings } from "@/lib/settings";
import SettingsForm from "./SettingsForm";

export default async function SettingsPage() {
  const c = (await currentStaff())!; const s = c.staff!;
  if (!can(s, "settings")) return <div className="empty"><h1 className="h3">Your level cannot change site settings</h1></div>;
  const st = await getSettings();
  return (
    <div className="stack-lg">
      <h1 className="h2">Site settings</h1>
      <p className="muted">These details appear across the site: the footer, the Contact page, structured data for search engines, and the store&rsquo;s GST wording. Company name, CIN and incorporation date are fixed in the site&rsquo;s code because they come from the certificate of incorporation.</p>
      <SettingsForm v={{ email: st.email, email2: st.email2, mobile: st.mobile, phone: st.phone, whatsapp: st.whatsapp, office: st.office, gstin: st.gstin, bookingUrl: st.bookingUrl, portalUrl: st.portalUrl, formatsUrl: st.formatsUrl, mapsUrl: st.mapsUrl, ga4Id: st.ga4Id, gscVerification: st.gscVerification, mailTo: st.mailTo }} />
    </div>
  );
}
