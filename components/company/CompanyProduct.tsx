import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import {
  ProductMedia,
  type ProductMediaAsset,
} from "@/components/products/ProductMedia";
import { companyPageCopy } from "@/content/company";

interface CompanyProductProps {
  media?: ProductMediaAsset;
}

export function CompanyProduct({ media }: CompanyProductProps) {
  const { product } = companyPageCopy;

  return (
    <section
      aria-labelledby="company-product-heading"
      className="py-[var(--section-space)] bg-[var(--color-surface-subtle)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-20">
          <div>
            <p className="section-eyebrow mb-4">{product.eyebrow}</p>
            <h2 id="company-product-heading" className="section-heading">
              {product.title}
            </h2>
          </div>

          <div className="max-w-[38rem]">
            <p className="body-copy">{product.description}</p>

            <p className="mt-5 inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-[var(--color-ink)]">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[var(--color-iris)] shrink-0"
              />
              <span>{product.ownershipStatement}</span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button href={product.primaryCta.href} variant="secondary">
                {product.primaryCta.label}
              </Button>
              <TextLink href={product.secondaryLink.href} external>
                {product.secondaryLink.label}
              </TextLink>
            </div>
          </div>
        </div>

        <ProductMedia media={media} />
      </Container>
    </section>
  );
}
