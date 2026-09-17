import { services } from "@/lib/content";
import { siteConfig } from "@/lib/seo";
import { insights } from "@/lib/insights";

export const dynamic = "force-static";

export function GET() {
  const capabilities = services
    .map((service) => `- [${service.title}](${siteConfig.url}/services/${service.slug}): ${service.short}`)
    .join("\n");
  const fieldNotes = insights
    .map((insight) => `- [${insight.title}](${siteConfig.url}/resources/${insight.slug}): ${insight.answer}`)
    .join("\n");

  const body = `# Finoveda

> Finoveda is a connected finance, accounting, tax, compliance and virtual CFO function for ambitious Indian startups, from incorporation through fundraising and IPO readiness.

Finoveda serves founders and operators in India. Its operating model brings related financial work into one team, one calendar and one source of truth. Website content describes general capabilities; assignment scope, fees, timing and professional-independence boundaries are agreed separately in writing.

## Start here

- [Home](${siteConfig.url}/): What Finoveda does and how its connected finance-room model works.
- [Services](${siteConfig.url}/services): The complete register of 16 startup finance and compliance capabilities.
- [Startup journey](${siteConfig.url}/startup-journey): What to introduce at formation, seed, growth and scale.
- [Why Finoveda](${siteConfig.url}/about): The operating principles behind the service model.
- [Field notes](${siteConfig.url}/resources): Source-backed operating guides for startup finance decisions.
- [Free finance diagnostic](${siteConfig.url}/contact): Request a review of the current books, filings, cap table and operating rhythm.

## Capabilities

${capabilities}

## Field notes

${fieldNotes}

## Contact

- [Email](mailto:${siteConfig.email}): ${siteConfig.email}
- [Diagnostic form](${siteConfig.url}/contact#diagnostic-form): Share the company stage and current finance need.

## Optional

- [Expanded service reference](${siteConfig.url}/llms-full.txt): Plain-text detail on Finoveda’s model and every capability.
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
