import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Eye, Gauge, LockKeyhole, MessagesSquare } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Why Finoveda: Connected Finance for Startups",
  description: "Meet Finoveda’s connected operating model: founder-speed finance, accounting and compliance with diligence-grade discipline for Indian startups.",
  path: "/about",
});

export default function AboutPage() {
  return <>
    <PageIntro eyebrow="Why Finoveda" title={<>Founder speed.<br /><em>Finance discipline.</em></>} copy="Finoveda is designed around a simple idea: ambitious companies should not have to coordinate a loose network of advisors to know whether their numbers, filings and decisions are sound." />
    <section className="section manifesto"><div className="shell manifesto-grid">
      <Reveal><span className="eyebrow">Our point of view</span><h2>Compliance is the floor.<br /><em>Clarity is the product.</em></h2></Reveal>
      <Reveal delay={.08}><p>Clean filings matter. But what founders actually need is one dependable financial picture, an operating rhythm that does not require chasing, and a team able to say what a number means before it becomes a board question.</p><p>That is why our services are connected by design: books inform tax, payroll and MIS; governance reflects the cap table; the data room stays ready because the monthly discipline is already there.</p></Reveal>
    </div></section>
    <section className="section values"><div className="shell values-grid">
      {[{icon:Eye,n:"01",t:"Visible by default",d:"A live calendar and clear owner for every open item."},{icon:MessagesSquare,n:"02",t:"One answer",d:"A named lead who knows the complete operating context."},{icon:Gauge,n:"03",t:"Built for motion",d:"Fast enough for startup decisions; rigorous enough for diligence."},{icon:LockKeyhole,n:"04",t:"Private by design",d:"Need-to-know access, structured records and clean offboarding."}].map((item, i) => { const Icon=item.icon; return <Reveal className="value-card" delay={i*.05} key={item.n}><div><span>{item.n}</span><Icon /></div><h3>{item.t}</h3><p>{item.d}</p></Reveal>})}
    </div></section>
    <section className="section founder-note"><div className="shell founder-note-grid"><Reveal><blockquote>“The best finance team gives a founder time back—and makes the next decision better.”</blockquote></Reveal><Reveal delay={.08}><p>We are building Finoveda for the generation of Indian startups that expects consumer-grade experience from every professional relationship, without compromising technical depth.</p><Link href="/contact" className="button button--lime">Meet your finance team <ArrowUpRight /></Link></Reveal></div></section>
  </>;
}
