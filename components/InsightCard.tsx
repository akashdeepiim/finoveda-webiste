import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import type { Insight } from "@/lib/insights";

export function InsightCard({ insight, featured = false }: { insight: Insight; featured?: boolean }) {
  return (
    <Link className={`insight-card ${featured ? "insight-card--featured" : ""}`} href={`/resources/${insight.slug}`}>
      <div className="insight-card-meta"><span>{insight.category}</span><span><Clock3 /> {insight.readTime}</span></div>
      <h2>{insight.title}</h2>
      <p>{insight.description}</p>
      <div className="insight-card-foot"><span>Read the field note</span><ArrowUpRight /></div>
    </Link>
  );
}
