import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import {
  ProductMedia,
  type ProductMediaAsset,
} from "@/components/products/ProductMedia";
import { companyPageCopy } from "@/content/company";
import { productsCopy } from "@/content/products";

interface CompanyProductProps {
  media?: ProductMediaAsset;
}

export function CompanyProduct({ media }: CompanyProductProps) {
  const { product } = companyPageCopy;
  const { kdeck, youta } = productsCopy;
  const products = [
    product,
    {
      title: kdeck.name,
      description: kdeck.summary,
      ownershipStatement: kdeck.ownershipStatement,
      primaryCta: { label: "Explore KDeck", href: "/products#kdeck" },
      secondaryLink: kdeck.link,
    },
    {
      title: youta.name,
      description: youta.summary,
      ownershipStatement: youta.ownershipStatement,
      primaryCta: { label: youta.explore.label, href: "/products" + youta.explore.href },
      secondaryLink: youta.link,
    },
  ];

  return (
    <section
      aria-labelledby="company-product-heading"
      className="py-[var(--section-space)] bg-[var(--color-surface-subtle)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <h2 id="company-product-heading" className="section-eyebrow mb-6">
          {product.eyebrow}
        </h2>
        <div className="divide-y divide-brand-border">
          {products.map((product) => (
            <div
              key={product.title}
              className="grid grid-cols-1 gap-6 py-10 first:pt-0 last:pb-0 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-20"
            >
              <h3 className="section-heading">{product.title}</h3>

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
          ))}
        </div>

        <ProductMedia media={media} />
      </Container>
    </section>
  );
}
