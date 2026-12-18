import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productsCopy } from "@/content/products";

export function CommunityOverview() {
  const { communities } = productsCopy;

  return (
    <section
      id={communities.id}
      aria-labelledby="communities-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="mx-auto max-w-[44rem] text-center">
          <SectionHeading
            eyebrow={communities.eyebrow}
            primary={communities.headingPrimary}
            secondary={communities.headingSecondary}
            description={communities.description}
            align="center"
            headingId="communities-heading"
          />
        </div>
      </Container>
    </section>
  );
}
