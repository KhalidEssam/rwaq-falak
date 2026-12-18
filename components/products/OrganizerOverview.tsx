import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productsCopy } from "@/content/products";

export function OrganizerOverview() {
  const { organizers } = productsCopy;

  return (
    <section
      id={organizers.id}
      aria-labelledby="organizers-heading"
      className="py-[var(--section-space)] bg-[var(--color-surface-subtle)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-start lg:gap-20">
          <SectionHeading
            eyebrow={organizers.eyebrow}
            primary={organizers.headingPrimary}
            secondary={organizers.headingSecondary}
            description={organizers.description}
            headingId="organizers-heading"
            className="max-w-[30rem]"
          />

          <ol className="w-full border-t border-[var(--color-border-subtle)]">
            {organizers.capabilities.map((capability) => (
              <li
                key={capability.index}
                className="flex items-baseline gap-5 border-b border-[var(--color-border-subtle)] py-5 md:py-6"
              >
                <span
                  aria-hidden="true"
                  className="text-[0.875rem] font-semibold tracking-[0.06em] text-[var(--color-iris)] tabular-nums shrink-0"
                >
                  {capability.index}
                </span>
                <span className="text-[1.1875rem] md:text-[1.375rem] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                  {capability.label}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
