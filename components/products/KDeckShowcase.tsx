import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { productsCopy } from "@/content/products";
import { KDeckPreview } from "./KDeckPreview";

export function KDeckShowcase() {
  const { kdeck } = productsCopy;
  return (
    <section
      id={kdeck.id}
      aria-labelledby="kdeck-heading"
      className="border-y border-brand-border bg-brand-surface py-[var(--section-space)]"
    >
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={kdeck.name}
            primary={kdeck.headingPrimary}
            secondary={kdeck.headingSecondary}
            headingId="kdeck-heading"
          />
          <p className="body-copy mt-6 max-w-[36rem]">{kdeck.description}</p>
          <p className="mt-5 flex items-center gap-2.5 text-[0.9375rem] font-medium text-brand-ink">
            <span
              aria-hidden
              className="size-2 shrink-0 rounded-full bg-brand-iris"
            />
            {kdeck.ownershipStatement}
          </p>
          <Button href={kdeck.link.href} external className="mt-8">
            {kdeck.link.label}
          </Button>
        </div>
        <KDeckPreview />
      </Container>
    </section>
  );
}
