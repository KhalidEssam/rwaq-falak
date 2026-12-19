import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { OrbitalArtwork } from "@/components/brand/OrbitalArtwork";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import styles from "./page.module.css";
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
      <section aria-labelledby="contact-hero-heading" className={styles.contact}>
        <Container className={styles.layout}>
          <div className={styles.intro}>
            <p className="section-eyebrow mb-4">{contactCopy.hero.eyebrow}</p>
            <h1 id="contact-hero-heading" className="page-hero-heading">
              {contactCopy.hero.headingPrimary}
              <span className="display-italic mt-1 block">{contactCopy.hero.headingSecondary}</span>
            </h1>
            <p className="hero-lead mt-6 max-w-[28rem]">{contactCopy.hero.description}</p>
          </div>
          <EnquiryForm />
          <div className={styles.details}>
            <ContactDetails email={siteConfig.companyContactEmail} />
            <OrbitalArtwork variant="page" className="mt-3 hidden lg:block" />
          </div>
        </Container>
      </section>
      <ProductSupport />
    </>
  );
}
