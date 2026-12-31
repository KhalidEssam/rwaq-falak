import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { YoutaShowcase } from "@/components/products/YoutaShowcase";
import { KDeckShowcase } from "@/components/products/KDeckShowcase";
import { companyCopy } from "@/content/company";
import { OperatingModel } from "@/components/home/OperatingModel";
import { ProjectSlider } from "@/components/home/ProjectSlider";
import { CloudPartners } from "@/components/home/CloudPartners";
import { ContactCTA } from "@/components/home/ContactCTA";
import { buildPageMetadata } from "@/lib/metadata";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Rwaq Falak — We Build and Operate Software Products",
    absoluteTitle: true,
    path: "/",
    description: companyCopy.metadata.description,
  }),
  verification: {
    other: { "facebook-domain-verification": "iazd3zapiu1gh3nzzfnbs2mj74qwnq" },
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <KDeckShowcase />
      <YoutaShowcase />
      <ProjectSlider />
      <OperatingModel />
      <CloudPartners />
      <ContactCTA />
    </>
  );
}
