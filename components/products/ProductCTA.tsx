import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { productsCopy } from "@/content/products";

export function ProductCTA() {
  const { cta } = productsCopy;

  return (
    <section
      aria-labelledby="product-cta-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="mx-auto flex max-w-[44rem] flex-col items-center text-center">
          <h2 id="product-cta-heading" className="section-heading">
            {cta.heading}
          </h2>
          <p className="body-copy mt-5 max-w-[34rem]">{cta.note}</p>

          <div className="mt-8 md:mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-3.5">
            <Button
              href={cta.primaryCta.href}
              variant="primary"
              external
              className="w-full max-w-[232px] sm:w-auto sm:max-w-none"
            >
              {cta.primaryCta.label}
            </Button>
            <Button
              href={cta.secondaryCta.href}
              variant="secondary"
              external
              className="w-full max-w-[232px] sm:w-auto sm:max-w-none"
            >
              {cta.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
