import { Hero } from "@/components/home/Hero";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { OperatingModel } from "@/components/home/OperatingModel";
import { CloudPartners } from "@/components/home/CloudPartners";
import { ContactCTA } from "@/components/home/ContactCTA";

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
