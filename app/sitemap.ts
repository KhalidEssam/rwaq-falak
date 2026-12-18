import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.productionUrl) {
    return [];
  }

  const baseUrl = siteConfig.productionUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  if (siteConfig.routes.productsPageReady) {
    entries.push({
      url: `${baseUrl}/products`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    });
  }

  if (siteConfig.routes.companyPageReady) {
    entries.push({
      url: `${baseUrl}/company`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  if (siteConfig.routes.contactPageReady) {
    entries.push({
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.6,
    });
  }

  if (siteConfig.routes.privacyPageReady) {
    entries.push({
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    });
  }

  if (siteConfig.routes.termsPageReady) {
    entries.push({
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    });
  }

  return entries;
}
