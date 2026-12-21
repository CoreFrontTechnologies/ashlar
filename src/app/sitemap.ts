import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { SERVICES } from "@/data/services";
import { INSIGHTS } from "@/data/insights";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl || "https://example.invalid";

  const staticRoutes = [
    "/",
    "/services/",
    "/industries/",
    "/approach/",
    "/work/",
    "/insights/",
    "/about/",
    "/faqs/",
    "/contact/",
    "/privacy-legal/",
  ];

  const serviceRoutes = SERVICES.map((s) => s.href);
  const insightRoutes = INSIGHTS.map((i) => i.href);

  return [...staticRoutes, ...serviceRoutes, ...insightRoutes].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: "monthly",
  }));
}
