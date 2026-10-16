"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

/* Google Analytics 4 loads only after the visitor allows analytics in the cookie banner (W-03).
   IP addresses are not stored by GA4; Google signals and ad personalisation are off; cookies last 13 months. */
declare global { interface Window { dataLayer: unknown[]; gtag: (...a: unknown[]) => void; FVConsent?: any; __fvGa?: string } }

function load(id: string) {
  if (window.__fvGa) return;
  window.__fvGa = id;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 34128000, cookie_flags: "SameSite=Lax;Secure" });
  const s = document.createElement("script"); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`; document.head.appendChild(s);
}
function view() { if (window.__fvGa && window.gtag) window.gtag("event", "page_view", { page_location: location.href, page_title: document.title }); }

export default function Analytics({ id }: { id: string }) {
  const path = usePathname(); const q = useSearchParams();
  useEffect(() => {
    if (!id) return;
    let tries = 0;
    const hook = () => {
      if (window.FVConsent && window.FVConsent.onConsent) { window.FVConsent.onConsent("analytics", () => { load(id); view(); }); return; }
      if (tries++ < 40) setTimeout(hook, 150);
    };
    hook();
  }, [id]);
  useEffect(() => { view(); }, [path, q]);
  return null;
}
