import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productsCopy } from "@/content/products";
import { YoutaBouquet } from "./YoutaBouquet";

export function YoutaShowcase() {
  const { youta } = productsCopy;
  return (
    <section id={youta.id} aria-labelledby="youta-heading"
      className="bg-white py-[var(--section-space)]">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="lg:col-start-2 lg:row-start-1">
          <SectionHeading
            eyebrow={youta.name}
            primary={youta.headingPrimary}
            secondary={youta.headingSecondary}
            headingId="youta-heading"
            description={youta.description}
          />
          <p className="mt-5 flex items-center gap-2.5 text-[0.9375rem] font-medium text-brand-ink">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-brand-iris" />
            {youta.ownershipStatement}
          </p>
          <Button href={youta.link.href} external className="mt-7">
            {youta.link.label}
          </Button>
        </div>
        <YoutaBouquet />
      </Container>
    </section>
  );
}
