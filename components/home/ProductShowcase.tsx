import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ProductMedia,
  type ProductMediaAsset,
} from "@/components/products/ProductMedia";
import { companyCopy } from "@/content/company";

export type ProductShowcaseMedia = ProductMediaAsset;

interface ProductShowcaseProps {
  /**
   * Approved product captures can be supplied here once available.
   * When omitted, the section renders as a complete typography-led composition
   * without empty frames or placeholder graphics.
   */
  media?: ProductShowcaseMedia;
}

export function ProductShowcase({ media }: ProductShowcaseProps) {
  const { productShowcase } = companyCopy;

  return (
    <section
      id={productShowcase.id}
      aria-labelledby="product-showcase-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-20">
          {/* Primary product introduction */}
          <div>
            <SectionHeading
              eyebrow={productShowcase.eyebrow}
              primary={productShowcase.headingPrimary}
              secondary={productShowcase.headingSecondary}
              headingId="product-showcase-heading"
            />

            <p className="body-copy mt-6 max-w-[37rem]">
              {productShowcase.description}
            </p>

            <p className="mt-5 inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-[var(--color-ink)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--color-iris)] shrink-0"
              />
              <span>{productShowcase.ownershipStatement}</span>
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <Button
                href={productShowcase.primaryCta.href}
                variant="primary"
                external
              >
                {productShowcase.primaryCta.label}
              </Button>

              {productShowcase.secondaryCta.available && (
                <Button
                  href={productShowcase.secondaryCta.href}
                  variant="secondary"
                >
                  {productShowcase.secondaryCta.label}
                </Button>
              )}
            </div>
          </div>

          {/* Editorial capability breakdown (rendered cleanly without boxed cards or placeholders) */}
          <div className="border-t border-[var(--color-border-subtle)] lg:border-t-0">
            <dl className="divide-y divide-[var(--color-border-subtle)] border-b border-[var(--color-border-subtle)] lg:border-t">
              {productShowcase.capabilities.map((item) => (
                <div key={item.audience} className="py-7">
                  <dt className="text-[1.25rem] md:text-[1.375rem] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                    {item.audience}
                  </dt>
                  <dd className="mt-2.5 max-w-[34rem] text-[1rem] md:text-[1.0625rem] leading-[1.6] text-[var(--color-body)]">
                    {item.summary}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <ProductMedia media={media} />
      </Container>
    </section>
  );
}
