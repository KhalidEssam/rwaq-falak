import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productsCopy } from "@/content/products";

export function AttendeeJourney() {
  const { attendees } = productsCopy;

  return (
    <section
      id={attendees.id}
      aria-labelledby="attendees-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <SectionHeading
          eyebrow={attendees.eyebrow}
          primary={attendees.headingPrimary}
          secondary={attendees.headingSecondary}
          headingId="attendees-heading"
          className="max-w-[44rem]"
        />

        {/* Connected sequence: horizontal on desktop, vertical inline-start rail on mobile */}
        <ol className="relative mt-14 md:mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
          {/* Desktop horizontal connecting hairline */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[14px] inset-x-0 h-px bg-[var(--color-border-subtle)]"
          />

          {attendees.steps.map((step, index) => (
            <li
              key={step.index}
              className="relative ps-8 md:ps-0 md:pt-9"
            >
              {/* Mobile vertical connecting rail */}
              {index < attendees.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="md:hidden absolute top-6 bottom-[-2.5rem] start-[9px] w-px bg-[var(--color-border-subtle)]"
                />
              )}

              {/* Orbital step point */}
              <span
                aria-hidden="true"
                className="absolute top-1.5 start-0 md:top-[5px] md:start-0 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--color-white)] border border-[var(--color-orbit-soft)]"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--color-iris)]" />
              </span>

              <div className="flex items-baseline gap-2.5">
                <span
                  aria-hidden="true"
                  className="text-[0.8125rem] font-semibold tracking-[0.08em] text-[var(--color-quiet)] tabular-nums"
                >
                  {step.index}
                </span>
                <h3 className="text-[0.9375rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-ink)]">
                  {step.title}
                </h3>
              </div>

              <p className="mt-3 max-w-[32ch] text-[1.0625rem] leading-[1.6] text-[var(--color-body)]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
