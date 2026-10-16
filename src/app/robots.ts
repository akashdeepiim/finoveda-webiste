import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const live = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production"; // Vercel preview deployments are not indexed
  return {
    rules: live ? [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/auth/", "/checkout", "/sign-in"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
