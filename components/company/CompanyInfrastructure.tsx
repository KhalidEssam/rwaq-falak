import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { companyPageCopy } from "@/content/company";

export function CompanyInfrastructure() {
  const { infrastructure } = companyPageCopy;

  return (
    <section
      aria-labelledby="company-infrastructure-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-end lg:gap-20">
          <SectionHeading
            eyebrow={infrastructure.eyebrow}
            primary={infrastructure.headingPrimary}
            secondary={infrastructure.headingSecondary}
            headingId="company-infrastructure-heading"
          />

          <div className="max-w-[38rem]">
            <p className="body-copy">{infrastructure.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <TextLink href={infrastructure.primaryLink.href}>
                {infrastructure.primaryLink.label}
              </TextLink>
              <TextLink href={infrastructure.secondaryLink.href}>
                {infrastructure.secondaryLink.label}
              </TextLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
