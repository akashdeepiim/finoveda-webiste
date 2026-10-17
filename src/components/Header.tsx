"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IC } from "./icons-client";
import { useCart } from "./Cart";

type Fam = { id: string; name: string; services: { id: string; name: string }[] };
const COMPANY = [["/why-finoveda", "Why FinoVeda"], ["/about", "About"], ["/about/vision-mission-goals", "Vision, mission and goals"], ["/careers", "Careers"], ["/for-professional-firms", "For professional firms"], ["/contact", "Contact"]];
const RES = [["/law-library", "Law library"], ["/blog", "Blog"], ["/news", "News"], ["/store", "Store"]];

const I = ({ n }: { n: string }) => <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: IC[n] || "" }} />;

/* The bar's links are on every page, so they are not prefetched as soon as the page loads (that work competes with the first
   paint on phones); the page they open is fetched when clicked. */
export default function Header({ logo, fams }: { logo: string; fams: Fam[] }) {
  const path = usePathname() || "/";
  const home = path === "/";
  const [menu, setMenu] = useState<null | "svc" | "co">(null);
  const [sheet, setSheet] = useState(false);
  const [dark, setDark] = useState(home);
  useEffect(() => { setDark(home); if (home) (window as any).FV_setHdrDark = setDark; return () => { delete (window as any).FV_setHdrDark; }; }, [home]);
  const cart = useCart();
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => { setMenu(null); setSheet(false); }, [path]);
  useEffect(() => {
    if (!menu) return;
    const out = (e: MouseEvent) => { if (bar.current && !bar.current.contains(e.target as Node)) setMenu(null); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(null); };
    document.addEventListener("mousedown", out); document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", esc); };
  }, [menu]);
  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    if (!sheet) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setSheet(false); };
    document.addEventListener("keydown", esc); return () => document.removeEventListener("keydown", esc);
  }, [sheet]);
  const cur = (p: string) => (path === p || path.startsWith(p + "/") ? { "aria-current": "page" as const } : {});
  const isSvc = path.startsWith("/services");
  const isCo = COMPANY.some(([p]) => path.startsWith(p));
  const showCart = cart.items.length > 0 || path.startsWith("/store") || path === "/checkout";

  return (
    <header className={`top${home && dark && !menu ? " dark" : ""}`} id="hdr">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap nav" ref={bar}>
        <Link className="brand" href="/" prefetch={false} aria-label="FinoVeda home"><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: logo }} /></Link>
        <ul>
          <li>
            <button type="button" aria-expanded={menu === "svc"} aria-controls="mega-svc" onClick={() => setMenu(menu === "svc" ? null : "svc")} {...(isSvc ? { "aria-current": "page" as const } : {})}>Services <I n="caret-down" /></button>
            {menu === "svc" && <div className="mega" id="mega-svc">
              {fams.map(f => <div key={f.id}><h4>{f.name}</h4>{f.services.slice(0, 5).map(s => <Link key={s.id} href={`/services/${s.id}`}>{s.name}</Link>)}</div>)}
              <div className="mfoot"><Link className="textlink" href="/services">All 27 services</Link><span className="small muted">We prepare. Independent professionals sign.</span></div>
            </div>}
          </li>
          <li><Link href="/how-we-work" prefetch={false} {...cur("/how-we-work")}>How we work</Link></li>
          {RES.map(([p, l]) => <li key={p}><Link href={p} prefetch={false} {...cur(p)}>{l}</Link></li>)}
          <li>
            <button type="button" aria-expanded={menu === "co"} aria-controls="mega-co" onClick={() => setMenu(menu === "co" ? null : "co")} {...(isCo ? { "aria-current": "page" as const } : {})}>Company <I n="caret-down" /></button>
            {menu === "co" && <div className="mega sm" id="mega-co"><div>{COMPANY.map(([p, l]) => <Link key={p} href={p}>{l}</Link>)}</div></div>}
          </li>
        </ul>
        <span className="grow" />
        {showCart && <button type="button" className="btn btn-ghost btn-sm cartbtn" aria-label={`Cart, ${cart.items.length} item${cart.items.length === 1 ? "" : "s"}`} onClick={() => cart.open()}><I n="shopping-bag" />{cart.items.length > 0 && <span className="badge" aria-hidden="true">{cart.items.length}</span>}</button>}
        <Link className="signin" href="/sign-in" prefetch={false} {...cur("/sign-in")}>Sign in</Link>
        <Link className="btn btn-primary hcbtn" href="/health-check" prefetch={false}>Free Health Check</Link>
        <button type="button" className="btn btn-ghost btn-sm burger" aria-label="Open menu" aria-expanded={sheet} onClick={() => setSheet(true)}><I n="list" /></button>
      </div>
      {/* The menu sheet renders into <body>: the header's backdrop blur would otherwise trap a fixed element inside the 64px bar. */}
      {sheet && createPortal(<div className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
        <div className="stop"><span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: logo }} /><button type="button" className="btn btn-ghost btn-sm" aria-label="Close menu" onClick={() => setSheet(false)} autoFocus><I n="x" /></button></div>
        <nav aria-label="Main">
          <p className="sgrp">Services</p><Link href="/services">All services</Link>
          {fams.map(f => <Link key={f.id} className="sub" href={`/services#${f.id}`}>{f.name}</Link>)}
          <p className="sgrp">Platform and resources</p><Link href="/how-we-work">How we work</Link>
          {RES.map(([p, l]) => <Link key={p} href={p}>{l}</Link>)}
          <p className="sgrp">Company</p>{COMPANY.map(([p, l]) => <Link key={p} href={p}>{l}</Link>)}<Link href="/sign-in">Sign in</Link>
        </nav>
        <div className="row" style={{ marginTop: 22 }}><Link className="btn btn-primary" href="/health-check">Free Health Check</Link><Link className="btn btn-ghost" href="/contact/book-a-call">Book a call</Link></div>
      </div>, document.body)}
    </header>
  );
}
