import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InsightCard } from "@/components/InsightCard";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { insights } from "@/lib/insights";

export function InsightsPreview() {
  return (
    <section className="section home-insights">
      <div className="shell section-head">
        <Reveal><span className="eyebrow">Finoveda field notes</span><h2>Frameworks worth using.<br /><em>Answers worth citing.</em></h2></Reveal>
        <Reveal delay={0.08}><p>Practical operating guides for founders building the finance function behind the next round, close or company stage.</p><Link className="text-link" href="/resources">Browse all field notes <ArrowUpRight /></Link></Reveal>
      </div>
      <Stagger className="shell home-insight-grid">
        {insights.slice(1).map((insight) => <StaggerItem key={insight.slug}><InsightCard insight={insight} /></StaggerItem>)}
      </Stagger>
    </section>
  );
}
