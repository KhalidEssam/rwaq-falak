import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { companyPageCopy } from "@/content/company";

export function CompanyOverview() {
  const { overview } = companyPageCopy;

  return (
    <section
      aria-labelledby="company-overview-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-20">
          <SectionHeading
            eyebrow={overview.eyebrow}
            primary={overview.headingPrimary}
            secondary={overview.headingSecondary}
            headingId="company-overview-heading"
          />

          <div className="flex flex-col gap-6 max-w-[38rem]">
            {overview.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body-copy">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
