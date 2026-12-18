import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { companyCopy } from "@/content/company";
import { isCompanyContactAvailable } from "@/content/site-config";

interface ContactCTAProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  showSupportLink?: boolean;
}

/**
 * Reusable Company Contact section.
 * Conditionally omitted from rendered routes until a verified
 * monitored company email address is configured.
 */
export function ContactCTA({
  eyebrow,
  heading,
  description,
  showSupportLink = true,
}: ContactCTAProps = {}) {
  if (!isCompanyContactAvailable) {
    return null;
  }

  const { contactCta } = companyCopy;

  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <p className="section-eyebrow mb-4">
            {eyebrow ?? contactCta.eyebrow}
          </p>
          <h2 id="contact-cta-heading" className="section-heading">
            {heading ?? contactCta.heading}
          </h2>

          {description && (
            <p className="body-copy mt-5 max-w-[34rem]">{description}</p>
          )}

          <div className="mt-8 md:mt-10">
            <Button href="/contact" variant="primary">
              {contactCta.primaryCtaLabel}
            </Button>
          </div>

          {showSupportLink && (
            <p className="mt-7 text-[0.9375rem] leading-[1.6] text-[var(--color-body)]">
              {contactCta.supportPrompt}{" "}
              <TextLink
                href={contactCta.supportHref}
                external
                className="text-[0.9375rem]"
              >
                {contactCta.supportLinkLabel}
              </TextLink>
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
