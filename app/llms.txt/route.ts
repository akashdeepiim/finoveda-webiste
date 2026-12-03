import { services, veritasWorkflows } from "@/lib/content";
import { siteConfig } from "@/lib/seo";
import { insights } from "@/lib/insights";

export const dynamic = "force-static";

export function GET() {
  const financeTopics = services
    .map((service) => `- [${service.title}](${siteConfig.url}/services/${service.slug}): ${service.short}`)
    .join("\n");
  const fieldNotes = insights
    .map((insight) => `- [${insight.title}](${siteConfig.url}/resources/${insight.slug}): ${insight.answer}`)
    .join("\n");

  const body = `# Finoveda

> ${siteConfig.description}

${veritasWorkflows} Access, advisory work, deliverables, owners, fees and timelines are agreed in writing for each engagement.

## Start here

- [Home](${siteConfig.url}/): What Finoveda does and how its connected finance-room model works.
- [Services](${siteConfig.url}/services): Veritas workflows and 16 topics to discuss when scoping finance work.
- [Startup journey](${siteConfig.url}/startup-journey): What to introduce at formation, seed, growth and scale.
- [Why Finoveda](${siteConfig.url}/about): The operating principles behind the service model.
- [Field notes](${siteConfig.url}/resources): Source-backed operating guides for startup finance decisions.
- [Free finance diagnostic](${siteConfig.url}/contact): Discuss the current setup, priorities and possible scope.

## Finance topics

${financeTopics}

## Field notes

${fieldNotes}

## Contact

- [Email](mailto:${siteConfig.email}): ${siteConfig.email}
- [Diagnostic form](${siteConfig.url}/contact#diagnostic-form): Share the company stage and current finance need.

## Optional

- [Expanded service reference](${siteConfig.url}/llms-full.txt): Workflows, finance topics and examples of possible outputs.
- [Privacy notice](${siteConfig.url}/privacy): How website enquiry data is handled.
- [Terms of use](${siteConfig.url}/terms): Terms governing the website and diagnostic enquiry flow.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
