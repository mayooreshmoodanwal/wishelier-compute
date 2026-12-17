import type { MetadataRoute } from "next";
import { getCanonicalSiteUrl } from "@/lib/metadata";

const PUBLIC_ROUTES = [
  "/",
  "/architecture",
  "/developers",
  "/benchmarks",
  "/pricing",
  "/regions",
  "/status",
  "/security",
  "/compliance",
  "/about",
  "/legal",
  "/legal/privacy",
  "/legal/terms",
  "/legal/aup",
  "/legal/security-residency",
  "/legal/sla",
  "/legal/billing",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalSiteUrl();

  return PUBLIC_ROUTES.map((route) => ({
    url: new URL(route, baseUrl).toString(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/legal") ? 0.4 : 0.8,
  }));
}
