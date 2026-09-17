import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stages } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function Journey({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`journey ${compact ? "journey--compact" : ""}`}>
      {stages.map((stage, index) => (
        <Reveal className={`journey-row accent-${stage.accent}`} key={stage.id} delay={index * .04}>
          <div className="journey-index"><span>{stage.id}</span><i /></div>
          <div className="journey-title"><span>{stage.eyebrow}</span><h3>{stage.title}</h3><p>{stage.subtitle}</p></div>
          <p className="journey-copy">{stage.copy}</p>
          {!compact && <div className="journey-tags">{stage.needs.map((need) => <span key={need}>{need}</span>)}</div>}
        </Reveal>
      ))}
      {compact && <Link href="/startup-journey" className="text-link">See the complete startup journey <ArrowUpRight /></Link>}
    </div>
  );
}
