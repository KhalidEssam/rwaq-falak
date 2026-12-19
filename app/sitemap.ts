import type { MetadataRoute } from "next";
import { routeAvailability, siteConfig } from "@/content/site-config";
import { publicPaths } from "@/lib/cms/posts";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!siteConfig.productionUrl) {
    return [];
  }

  const baseUrl = siteConfig.productionUrl.replace(/\/$/, "");

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/book-a-meeting`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  if (routeAvailability.products) {
    entries.push({
      url: `${baseUrl}/products`,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  if (routeAvailability.company) {
    entries.push({
      url: `${baseUrl}/company`,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  if (routeAvailability.contact) {
    entries.push({
      url: `${baseUrl}/contact`,
      changeFrequency: "yearly",
      priority: 0.6,
    });
  }

  if (routeAvailability.privacy) {
    entries.push({
      url: `${baseUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.3,
    });
  }

  if (routeAvailability.terms) {
    entries.push({
      url: `${baseUrl}/terms`,
      changeFrequency: "yearly",
      priority: 0.3,
    });
  }

  const paths = await publicPaths();
  const collections = new Set(["portfolio", "blog", "blog/ar", ...paths.map(p => p.kind)]);
  for (const kind of collections) entries.push({ url: baseUrl + "/" + kind });
  for (const {kind,slug} of paths) entries.push({ url: baseUrl + "/" + kind + "/" + slug });
  return entries;
}
