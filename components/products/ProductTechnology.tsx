import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { productsCopy } from "@/content/products";

export function ProductTechnology() {
  const { technology } = productsCopy;

  return (
    <section
      id={technology.id}
      aria-labelledby="product-technology-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <SectionHeading
            eyebrow={technology.eyebrow}
            primary={technology.headingPrimary}
            secondary={technology.headingSecondary}
            headingId="product-technology-heading"
          />

          <div className="max-w-[36rem]">
            <p className="body-copy">{technology.description}</p>
            <div className="mt-6">
              <TextLink href={technology.link.href}>
                {technology.link.label}
              </TextLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
