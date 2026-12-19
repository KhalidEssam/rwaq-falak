import type { Metadata } from "next";
import { PublishedLinks } from "@/components/PublishedLinks";

export const dynamic = "force-dynamic";
import { CompanyHero } from "@/components/company/CompanyHero";
import { CompanyOverview } from "@/components/company/CompanyOverview";
import { CompanyOperatingModel } from "@/components/company/CompanyOperatingModel";
import { CompanyProduct } from "@/components/company/CompanyProduct";
import { CompanyInfrastructure } from "@/components/company/CompanyInfrastructure";
import { ContactCTA } from "@/components/home/ContactCTA";
import { companyPageCopy } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: companyPageCopy.metadata.title,
  description: companyPageCopy.metadata.description,
  path: "/company",
});

export default function CompanyPage() {
  return (
    <>
      <CompanyHero />
      <CompanyOverview />
      <CompanyOperatingModel />
      <CompanyProduct />
      <CompanyInfrastructure />
      <PublishedLinks />
      <ContactCTA
        eyebrow={companyPageCopy.contact.eyebrow}
        heading={companyPageCopy.contact.heading}
        description={companyPageCopy.contact.description}
      />
    </>
  );
}
