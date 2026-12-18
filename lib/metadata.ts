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
  // Avoid generating localhost or preview-host URLs from an implicit metadataBase.
  const images = canIndex && siteConfig.productionUrl
    ? [{
        url: new URL("/brand/rwaq-falak-social.png", siteConfig.productionUrl),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Rwaq Falak — We build software. We run it, too. Two orbital arcs below the company logo.",
      }]
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(canIndex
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
      ...(canIndex ? { url: path, images } : {}),
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      images,
      title: fullTitle,
      description,
    },
    robots: canIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
