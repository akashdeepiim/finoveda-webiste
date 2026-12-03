import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Eye, Gauge, LockKeyhole, MessagesSquare } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { Reveal } from "@/components/Reveal";
import { veritasWorkflows } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Why Finoveda: Connected Finance for Startups",
  description: "Learn what Finoveda Veritas supports and how work, ownership and schedules are agreed for each startup finance engagement.",
  path: "/about",
});

export default function AboutPage() {
  return <>
    <PageIntro eyebrow="Why Finoveda" title={<>Founder speed.<br /><em>Finance discipline.</em></>} copy="Finoveda is designed around a simple idea: ambitious companies should not have to coordinate a loose network of advisors to know whether their numbers, filings and decisions are sound." />
    <section className="section manifesto"><div className="shell manifesto-grid">
      <Reveal><span className="eyebrow">Our point of view</span><h2>Compliance is the floor.<br /><em>Clarity is the product.</em></h2></Reveal>
      <Reveal delay={.08}><p>{veritasWorkflows}</p><p>We agree which workflows and advisory work fit your company, who is responsible and when the work is due before an engagement starts.</p></Reveal>
    </div></section>
    <section className="section values"><div className="shell values-grid">
      {[{icon:Eye,n:"01",t:"See what’s due",d:"A compliance calendar for supported obligations."},{icon:MessagesSquare,n:"02",t:"Clear ownership",d:"Agree who prepares, reviews and approves the work."},{icon:Gauge,n:"03",t:"A planned close",d:"Set a schedule around your records and review needs."},{icon:LockKeyhole,n:"04",t:"Access by role",d:"Veritas supports role-based access to records."}].map((item, i) => { const Icon=item.icon; return <Reveal className="value-card" delay={i*.05} key={item.n}><div><span>{item.n}</span><Icon /></div><h3>{item.t}</h3><p>{item.d}</p></Reveal>})}
    </div></section>
    <section className="section founder-note"><div className="shell founder-note-grid"><Reveal><blockquote>“The best finance team gives a founder time back—and makes the next decision better.”</blockquote></Reveal><Reveal delay={.08}><p>We’re building Finoveda for Indian startups that need reliable finance records and a clear plan for the work ahead.</p><Link href="/contact" className="button button--lime">Talk about your setup <ArrowUpRight /></Link></Reveal></div></section>
  </>;
}
