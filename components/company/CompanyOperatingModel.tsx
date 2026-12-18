import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { companyPageCopy } from "@/content/company";

export function CompanyOperatingModel() {
  const { operatingModel } = companyPageCopy;

  return (
    <section
      id="operating-model"
      aria-labelledby="company-operating-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <SectionHeading
          eyebrow={operatingModel.eyebrow}
          primary={operatingModel.headingPrimary}
          secondary={operatingModel.headingSecondary}
          headingId="company-operating-heading"
          className="max-w-[44rem]"
        />

        <ol className="mt-12 md:mt-16 border-t border-[var(--color-border-subtle)]">
          {operatingModel.pillars.map((pillar) => (
            <li
              key={pillar.index}
              className="grid grid-cols-1 gap-4 border-b border-[var(--color-border-subtle)] py-8 md:grid-cols-[5rem_11rem_minmax(0,1fr)] md:items-baseline md:gap-8 md:py-10"
            >
              <span
                aria-hidden="true"
                className="text-[1.75rem] md:text-[2.25rem] font-light tracking-[-0.03em] text-[var(--color-iris)] tabular-nums leading-none"
              >
                {pillar.index}
              </span>

              <h3 className="text-[1.5rem] md:text-[1.75rem] font-[var(--weight-display)] tracking-[-0.025em] text-[var(--color-ink)]">
                {pillar.title}
              </h3>

              <div className="max-w-[40rem]">
                <p className="body-copy text-[var(--color-ink)]">
                  {pillar.summary}
                </p>
                <p className="mt-2.5 text-[1rem] leading-[1.6] text-[var(--color-quiet)]">
                  {pillar.practice}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
