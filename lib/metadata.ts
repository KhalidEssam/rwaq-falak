import type { Metadata } from "next";
import { isIndexable, siteConfig } from "@/content/site-config";

export interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
  indexable?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  indexable = true,
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle
    ? title
    : `${title} — ${siteConfig.companyName}`;
  const canIndex = Boolean(indexable && isIndexable);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(siteConfig.productionUrl
      ? {
          alternates: {
            canonical: path,
          },
        }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.companyName,
      title: fullTitle,
      description,
      ...(siteConfig.productionUrl ? { url: path } : {}),
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
    robots: canIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
