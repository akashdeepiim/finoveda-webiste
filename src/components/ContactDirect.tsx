import Link from "next/link";
import Icon from "./Icon";
import type { Settings } from "@/lib/settings";

/** Direct contact details beside the contact forms. */
export default function Direct({ st }: { st: Settings }) {
  return (
    <div className="stack-lg">
      <div className="card"><h2 className="h4">Reach us directly</h2>
        <ul className="direct">
          <li><Icon name="envelope" /><a href={`mailto:${st.email}`}>{st.email}</a></li>
          <li><Icon name="phone" /><a href={`tel:${st.mobile.replace(/\s/g, "")}`}>{st.mobile}</a></li>
          <li><Icon name="phone" /><a href={`tel:${st.phone.replace(/\s/g, "")}`}>{st.phone}</a></li>
        </ul>
        <a className="btn btn-ghost btn-sm" href={`https://wa.me/${st.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp-logo" /> Chat on WhatsApp</a>
      </div>
      <div className="card"><h2 className="h4">Registered office</h2><p className="muted" style={{ margin: "8px 0 14px" }}>{st.company}<br />{st.office}</p>
        {/^https:\/\//.test(st.mapsUrl) ? <a className="textlink" href={st.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a> : null}</div>
      <div className="card"><h2 className="h4">Book a call online</h2>
        <p className="muted" style={{ margin: "8px 0 14px" }}>{st.bookingUrl ? "Pick a slot in our calendar." : "Tell us which days and times suit you, and we confirm a slot by email."}</p>
        {/^https:\/\//.test(st.bookingUrl) ? <a className="btn btn-primary btn-sm" href={st.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a> : <Link className="btn btn-ghost btn-sm" href="/contact/book-a-call">Book a call</Link>}</div>
    </div>
  );
}

