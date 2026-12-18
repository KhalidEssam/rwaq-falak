import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ProductSupport } from "@/components/contact/ProductSupport";
import { contactCopy } from "@/content/contact";
import { isCompanyContactAvailable, siteConfig } from "@/content/site-config";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: contactCopy.metadata.title,
  description: contactCopy.metadata.description,
  path: "/contact",
  indexable: isCompanyContactAvailable,
});

export default function ContactPage() {
  if (!isCompanyContactAvailable || !siteConfig.companyContactEmail) {
    notFound();
  }

  return (
    <>
      <PageHero
        eyebrow={contactCopy.hero.eyebrow}
        primary={contactCopy.hero.headingPrimary}
        secondary={contactCopy.hero.headingSecondary}
        description={contactCopy.hero.description}
        headingId="contact-hero-heading"
      />
      <ContactDetails email={siteConfig.companyContactEmail} />
      <ProductSupport />
    </>
  );
}
