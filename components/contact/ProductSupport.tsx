import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { contactCopy } from "@/content/contact";

export function ProductSupport() {
  const { support } = contactCopy;

  return (
    <section
      aria-labelledby="product-support-heading"
      className="py-[var(--section-space)] bg-[var(--color-surface-subtle)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="max-w-[42rem]">
          <p className="section-eyebrow mb-4">{support.eyebrow}</p>
          <h2 id="product-support-heading" className="section-heading">
            {support.heading}
          </h2>
          <p className="body-copy mt-5 max-w-[36rem]">{support.description}</p>
          <div className="mt-8">
            <Button href={support.actionHref} variant="secondary" external>
              {support.actionLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
