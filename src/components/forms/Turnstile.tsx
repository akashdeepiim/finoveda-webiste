"use client";
import { useEffect, useRef } from "react";

/* The bot check widget. Renders nothing until a site key is configured. The script loads only when the form comes
   near the screen, and the check usually passes without the visitor doing anything ("interaction-only"). The token
   lands in a hidden "cf-turnstile-response" field inside the form; `reset` gets a fresh token after each submission. */
declare global { interface Window { turnstile?: { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id?: string) => void }; __fvTs?: Promise<void> } }
const KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const load = () => (window.__fvTs ||= new Promise<void>((res, rej) => {
  const s = document.createElement("script");
  s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"; s.async = true; s.defer = true;
  s.onload = () => res(); s.onerror = () => { window.__fvTs = undefined; rej(new Error("turnstile")); };
  document.head.appendChild(s);
}));

export default function Turnstile({ reset }: { reset?: unknown }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string>("");
  useEffect(() => {
    if (!KEY || !box.current) return;
    const el = box.current;
    let gone = false;
    const io = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      load().then(() => {
        if (gone || !window.turnstile || id.current) return;
        id.current = window.turnstile.render(el, { sitekey: KEY, appearance: "interaction-only", theme: "auto", action: "website-form" });
      }).catch(() => { /* the server will say the check failed; the visitor can retry */ });
    }, { rootMargin: "400px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); if (id.current && window.turnstile) { try { window.turnstile.remove(id.current); } catch { /* gone */ } } id.current = ""; };
  }, []);
  useEffect(() => { if (id.current && window.turnstile && reset !== undefined) { try { window.turnstile.reset(id.current); } catch { /* gone */ } } }, [reset]);
  if (!KEY) return null;
  return <div ref={box} className="ts" />;
}
