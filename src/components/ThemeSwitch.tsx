"use client";
import { useEffect, useState } from "react";

/* The chosen theme is remembered in fv_prefs only if the visitor allowed functional cookies (W-03);
   otherwise it lasts for this visit. */
type T = "system" | "light" | "dark";
export function applyTheme(t: T) { if (t === "system") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t); }
function remember(t: T) {
  const w = window as any;
  if (!(w.FVConsent && w.FVConsent.has && w.FVConsent.has("functional"))) return;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `fv_prefs=${encodeURIComponent(JSON.stringify({ theme: t }))}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax${secure}`;
}
export default function ThemeSwitch() {
  const [t, setT] = useState<T>("system");
  useEffect(() => { const a = document.documentElement.getAttribute("data-theme"); setT(a === "light" || a === "dark" ? a : "system"); }, []);
  return (
    <div className="theme" role="group" aria-labelledby="f-theme">
      {(["system", "light", "dark"] as T[]).map(x => <button key={x} type="button" aria-pressed={t === x} onClick={() => { setT(x); applyTheme(x); remember(x); }}>{x[0].toUpperCase() + x.slice(1)}</button>)}
    </div>
  );
}
