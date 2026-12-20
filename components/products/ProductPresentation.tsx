import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import {
  ProductMedia,
  type ProductMediaAsset,
} from "@/components/products/ProductMedia";
import { productsCopy } from "@/content/products";

interface ProductPresentationProps {
  media?: ProductMediaAsset;
}

export function ProductPresentation({ media }: ProductPresentationProps) {
  const { presentation } = productsCopy;

  return (
    <section
      id={presentation.id}
      aria-labelledby="product-presentation-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)]"
    >
      <Container>
        <SectionHeading
          eyebrow={presentation.eyebrow}
          primary={presentation.headingPrimary}
          secondary={presentation.headingSecondary}
          description={presentation.description}
          headingId="product-presentation-heading"
          className="max-w-[46rem]"
        />

        <TextLink className="mt-4" href={productsCopy.cta.primaryCta.href} external>
          {productsCopy.cta.primaryCta.label}
        </TextLink>

        {/* Atmospheric editorial map stage */}
        <div
          className="relative mt-12 md:mt-16 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-white)] p-6 sm:p-10 md:p-12"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 56% 58% at 14% 12%, rgba(251, 226, 205, 0.55) 0%, rgba(251, 226, 205, 0) 70%), radial-gradient(ellipse 58% 60% at 88% 18%, rgba(233, 227, 250, 0.65) 0%, rgba(233, 227, 250, 0) 72%)",
          }}
        >
          {/* Connecting orbital arc across the three audience columns on desktop */}
          <div aria-hidden="true" className="hidden md:block mb-6">
            <svg
              viewBox="0 0 1080 54"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto select-none pointer-events-none"
            >
              <path
                d="M40 44Q540 2 1040 44"
                stroke="var(--color-orbit-soft)"
                strokeWidth="1.2"
              />
              <circle cx="170" cy="27" r="5" fill="var(--color-iris)" />
              <circle cx="540" cy="23" r="5" fill="var(--color-iris)" />
              <circle cx="910" cy="27" r="5" fill="var(--color-iris)" />
            </svg>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {presentation.audiences.map((audience) => (
              <div
                key={audience.id}
                className="flex flex-col justify-between border-t border-[var(--color-border-subtle)] pt-5 first:border-t-0 first:pt-0 md:border-t-0 md:pt-0"
              >
                <div>
                  <h3 className="text-[1.25rem] md:text-[1.375rem] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
                    {audience.label}
                  </h3>
                  <p className="mt-2.5 text-[1rem] leading-[1.6] text-[var(--color-body)] max-w-[30ch]">
                    {audience.summary}
                  </p>
                </div>

                <div className="mt-4">
                  <Link
                    href={audience.href}
                    className="editorial-link group inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-medium"
                  >
                    <span>See {audience.label.toLowerCase()}</span>
                    <ArrowDownRight
                      aria-hidden="true"
                      strokeWidth={1.9}
                      className="h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ProductMedia media={media} />
      </Container>
    </section>
  );
}
