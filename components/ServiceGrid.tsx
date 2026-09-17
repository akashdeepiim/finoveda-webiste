import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { Stagger, StaggerItem } from "@/components/Reveal";
import { CapabilityArtifact } from "@/components/CapabilityArtifact";

export function ServiceGrid({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? services.slice(0, limit) : services;
  return (
    <Stagger className={`service-grid ${limit ? "service-grid--preview" : "service-grid--register"}`}>
      {items.map((service, index) => {
        const Icon = service.icon;
        return (
          <StaggerItem className="service-card-wrap" key={service.slug}>
            <Link className="service-card" href={`/services/${service.slug}`}>
              <div className="service-card-index">
                <span>{service.number}</span>
                <Icon />
              </div>
              <div className="service-card-copy">
                <span className="service-card-stage">{service.stages[0]}{service.stages.length > 1 ? ` → ${service.stages.at(-1)}` : ""}</span>
                <h3>{service.title}</h3>
                <p>{service.short}</p>
                <div className="service-card-tags">{service.stages.map((stage) => <i key={stage}>{stage}</i>)}</div>
              </div>
              <CapabilityArtifact service={service} compact />
              <div className="service-card-foot">
                <span>{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                <ArrowUpRight />
              </div>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
