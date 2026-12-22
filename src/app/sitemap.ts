import type { MetadataRoute } from "next";
import { getCreators } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://impactnepal.com";
  const creators = await getCreators();

  const staticRoutes = [
    "",
    "/about",
    "/creators",
    "/for-brands",
    "/for-creators",
    "/services",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const creatorRoutes = creators.map((c) => ({
    url: `${baseUrl}/creators/${c.slug}`,
    lastModified: new Date(c.updated_at),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...creatorRoutes];
}
