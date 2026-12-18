import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { companyCopy } from "@/content/company";
import { isCompanyContactAvailable, siteConfig } from "@/content/site-config";

/**
 * Reusable Company Contact section.
 * Conditionally omitted from the rendered preview until a verified
 * company contact route or monitored company email address is configured.
 */
export function ContactCTA() {
  if (!isCompanyContactAvailable) {
    return null;
  }

  const { contactCta } = companyCopy;
  const contactHref = siteConfig.routes.contactPageReady
    ? "/contact"
    : `mailto:${siteConfig.companyContactEmail}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <p className="section-eyebrow mb-4">{contactCta.eyebrow}</p>
          <h2 id="contact-cta-heading" className="section-heading">
            {contactCta.heading}
          </h2>

          <div className="mt-8 md:mt-10">
            <Button href={contactHref} variant="primary">
              {contactCta.primaryCtaLabel}
            </Button>
          </div>

          <p className="mt-7 text-[0.9375rem] leading-[1.6] text-[var(--color-body)]">
            {contactCta.supportPrompt}{" "}
            <a
              href={contactCta.supportHref}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link inline-flex items-center gap-1"
            >
              <span>{contactCta.supportLinkLabel}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
                strokeWidth={1.9}
              />
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
