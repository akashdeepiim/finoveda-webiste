import { insights } from "@/lib/insights";
import { siteConfig } from "@/lib/seo";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value.replace(/[<>&'\"]/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[char] ?? char);
}

export function GET() {
  const items = insights.map((insight) => `
    <item>
      <title>${escapeXml(insight.title)}</title>
      <link>${siteConfig.url}/resources/${insight.slug}</link>
      <guid isPermaLink="true">${siteConfig.url}/resources/${insight.slug}</guid>
      <description>${escapeXml(insight.description)}</description>
      <pubDate>${new Date(`${insight.publishedAt}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXml(insight.category)}</category>
    </item>`).join("");

  const feed = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>Finoveda field notes</title>
    <link>${siteConfig.url}/resources</link>
    <description>Practical startup finance operating guides for Indian founders.</description>
    <language>en-IN</language>${items}
  </channel>
</rss>`;

  return new Response(feed, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
