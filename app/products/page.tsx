import type { Metadata } from "next";
import { PublishedLinks } from "@/components/PublishedLinks";

export const dynamic = "force-dynamic";
import { ProductHero } from "@/components/products/ProductHero";
import { YoutaShowcase } from "@/components/products/YoutaShowcase";
import { KDeckShowcase } from "@/components/products/KDeckShowcase";
import { ProductPresentation } from "@/components/products/ProductPresentation";
import { AttendeeJourney } from "@/components/products/AttendeeJourney";
import { OrganizerOverview } from "@/components/products/OrganizerOverview";
import { CommunityOverview } from "@/components/products/CommunityOverview";
import { ProductTechnology } from "@/components/products/ProductTechnology";
import { ProductCTA } from "@/components/products/ProductCTA";
import { productsCopy } from "@/content/products";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: productsCopy.metadata.title,
  description: productsCopy.metadata.description,
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <ProductHero />
      <KDeckShowcase />
      <YoutaShowcase />
      <ProductPresentation />
      <AttendeeJourney />
      <OrganizerOverview />
      <CommunityOverview />
      <ProductCTA />
      <ProductTechnology />
      <PublishedLinks products />
    </>
  );
}
