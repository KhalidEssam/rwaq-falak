import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { companyCopy } from "@/content/company";

export function OperatingModel() {
  const { operatingModel } = companyCopy;

  return (
    <section
      id={operatingModel.id}
      aria-labelledby="operating-model-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="max-w-[44rem]">
          <SectionHeading
            eyebrow={operatingModel.eyebrow}
            primary={operatingModel.heading}
            description={operatingModel.description}
            headingId="operating-model-heading"
          />

          {operatingModel.companyCta.available && (
            <div className="mt-7">
              <Link
                href={operatingModel.companyCta.href}
                className="editorial-link group inline-flex items-center gap-1.5 text-[1rem] font-medium"
              >
                <span>{operatingModel.companyCta.label}</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.9}
                  className="h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          )}
        </div>

        {/* Open editorial three-part operating model — hairline ruled, no boxed cards */}
        <ol className="mt-14 md:mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {operatingModel.pillars.map((pillar) => (
            <li
              key={pillar.title}
              className="border-t border-[var(--color-border-subtle)] pt-6"
            >
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className="text-[0.875rem] font-semibold tracking-[0.06em] text-[var(--color-iris)] tabular-nums"
                >
                  {pillar.index}
                </span>
                <h3 className="text-[1.5rem] md:text-[1.75rem] font-[var(--weight-display)] tracking-[-0.025em] text-[var(--color-ink)]">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-3.5 max-w-[34ch] text-[1rem] md:text-[1.0625rem] leading-[1.6] text-[var(--color-body)]">
                {pillar.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
