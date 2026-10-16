"use client";
import { useEffect, useRef, useState } from "react";

/** Contents for long documents: marks the section in view, folds away on phones. The list itself is server HTML. */
export default function DocToc({ html, label = "On this page" }: { html: string; label?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const links = [...(box.current?.querySelectorAll<HTMLAnchorElement>("a[href^='#']") || [])];
    const targets = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean) as HTMLElement[];
    if (!targets.length) return;
    const io = new IntersectionObserver(es => {
      const vis = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (!vis) return;
      links.forEach(a => a.toggleAttribute("aria-current", a.hash.slice(1) === vis.target.id));
      links.forEach(a => { if (a.hasAttribute("aria-current")) a.setAttribute("aria-current", "true"); });
    }, { rootMargin: "-90px 0px -65% 0px" });
    targets.forEach(t => io.observe(t));
    const close = (e: Event) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); };
    box.current?.addEventListener("click", close);
    const b = box.current;
    return () => { io.disconnect(); b?.removeEventListener("click", close); };
  }, []);
  return (
    <nav className={`toc${open ? " open" : ""}`} aria-label={label} ref={box}>
      <p className="toc-label">{label}</p>
      <button type="button" className="toc-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>{label}<span aria-hidden="true">{open ? "−" : "+"}</span></button>
      <ol className="toc-list" dangerouslySetInnerHTML={{ __html: html }} />
    </nav>
  );
}

export function PrintButton() {
  return <button type="button" className="btn btn-ghost btn-sm" onClick={() => window.print()}>Print this page</button>;
}
export function CookieSettingsButton() {
  return <button type="button" className="btn btn-primary btn-sm" data-fv-cookie-settings>Change my cookie settings</button>;
}
