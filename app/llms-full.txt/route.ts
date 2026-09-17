import { services, stages } from "@/lib/content";
import { siteConfig, startupFinanceFaq } from "@/lib/seo";
import { insights } from "@/lib/insights";

export const dynamic = "force-static";

export function GET() {
  const stageGuide = stages
    .map((stage) => `## ${stage.title}: ${stage.subtitle}\n\n${stage.copy}\n\nTypical needs: ${stage.needs.join(", ")}.`)
    .join("\n\n");

  const serviceGuide = services
    .map((service) => `## ${service.number}. ${service.title}

${service.promise}

Summary: ${service.short}

Relevant stages: ${service.stages.join(", ")}.

Work covered:
${service.work.map((item) => `- ${item}`).join("\n")}

Typical outputs:
${service.deliverables.map((item) => `- ${item}`).join("\n")}

When it matters: ${service.when}

Page: ${siteConfig.url}/services/${service.slug}`)
    .join("\n\n");

  const faq = startupFinanceFaq
    .map((item) => `## ${item.question}\n\n${item.answer}`)
    .join("\n\n");
  const fieldNotes = insights
    .map((insight) => `## ${insight.title}\n\n${insight.answer}\n\nKey takeaways:\n${insight.takeaways.map((item) => `- ${item}`).join("\n")}\n\nRead: ${siteConfig.url}/resources/${insight.slug}`)
    .join("\n\n");

  const body = `# Finoveda: expanded reference

> A plain-text reference for understanding Finoveda’s startup finance, accounting, compliance and CFO capabilities.

## What Finoveda is

Finoveda is a connected financial operations partner for ambitious Indian startups. It coordinates books, tax, payroll, governance, management reporting and transaction readiness so the company works from one operating context rather than a loose network of advisors.

The model is designed around one named engagement lead, a visible calendar, a structured close and records that stay ready for investors, auditors and boards. The free diagnostic reviews the current setup and returns a practical priority map; it does not create an advisor-client relationship or an obligation to proceed.

## Professional independence

A statutory auditor cannot also provide certain bookkeeping, internal-audit, advisory or outsourced finance services to the same company. Finoveda defines that boundary before engagement and coordinates with an independent auditor where required.

# Finance by startup stage

${stageGuide}

# Capability reference

${serviceGuide}

# Founder field notes

${fieldNotes}

# Common questions

${faq}

# Contact

Email: ${siteConfig.email}

Diagnostic: ${siteConfig.url}/contact#diagnostic-form

Privacy: ${siteConfig.url}/privacy

Terms: ${siteConfig.url}/terms
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
