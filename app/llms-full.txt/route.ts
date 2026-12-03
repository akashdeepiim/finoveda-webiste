import { services, stages, veritasWorkflows } from "@/lib/content";
import { siteConfig, startupFinanceFaq } from "@/lib/seo";
import { insights } from "@/lib/insights";

export const dynamic = "force-static";

export function GET() {
  const stageGuide = stages
    .map((stage) => `## ${stage.title}: ${stage.subtitle}\n\n${stage.copy}\n\nTypical needs: ${stage.needs.join(", ")}.`)
    .join("\n\n");

  const serviceGuide = services
    .map((service) => `## ${service.number}. ${service.title}

${service.intro}

${service.short}

Relevant stages: ${service.stages.join(", ")}.

Topics to discuss
${service.topics.map((item) => `- ${item}`).join("\n")}

Example outputs
${service.exampleOutputs.map((item) => `- ${item}`).join("\n")}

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

> ${siteConfig.description}

## Finoveda Veritas

${veritasWorkflows}

## Engagement scope

The free diagnostic is an initial conversation about the current setup and priorities. Platform access, advisory work, deliverables, owners, fees and schedules depend on the written engagement.

Before work begins, we clarify who prepares records, who reviews them and who is responsible for filings or independent sign-off where applicable.

# Finance by startup stage

${stageGuide}

# Finance topics and example outputs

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
