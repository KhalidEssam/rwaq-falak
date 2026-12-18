import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { OperatingModel } from "@/components/home/OperatingModel";
import { CloudPartners } from "@/components/home/CloudPartners";
import { ContactCTA } from "@/components/home/ContactCTA";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Rwaq Falak — We Build and Operate Software Products",
  absoluteTitle: true,
  path: "/",
  description:
    "Rwaq Falak is a digital venture company. We build software products and own and operate Rwaq Meet, an events and community platform in Egypt.",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductShowcase />
      <OperatingModel />
      <CloudPartners />
      <ContactCTA />
    </>
  );
}
