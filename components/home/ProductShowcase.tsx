import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { companyCopy } from "@/content/company";

export interface ProductShowcaseMedia {
  desktopSrc: string;
  desktopAlt: string;
  desktopWidth: number;
  desktopHeight: number;
  mobileSrc?: string;
  mobileAlt?: string;
  mobileWidth?: number;
  mobileHeight?: number;
  caption?: string;
}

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

        {/* Optional approved product media stage (omitted entirely until approved captures exist) */}
        {media && (
          <figure className="mt-14 md:mt-20">
            <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-subtle)]">
              <Image
                src={media.desktopSrc}
                alt={media.desktopAlt}
                width={media.desktopWidth}
                height={media.desktopHeight}
                sizes="(min-width: 1280px) 1200px, (min-width: 768px) 92vw, 100vw"
                className="block w-full h-auto"
              />
              {media.mobileSrc && media.mobileWidth && media.mobileHeight && (
                <div className="hidden md:block absolute end-6 bottom-6 w-[220px] overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-white)] shadow-[0_20px_50px_rgba(25,24,36,0.14)]">
                  <Image
                    src={media.mobileSrc}
                    alt={media.mobileAlt ?? ""}
                    width={media.mobileWidth}
                    height={media.mobileHeight}
                    sizes="220px"
                    className="block w-full h-auto"
                  />
                </div>
              )}
            </div>
            {media.caption && (
              <figcaption className="mt-4 text-[0.9375rem] text-[var(--color-quiet)]">
                {media.caption}
              </figcaption>
            )}
          </figure>
        )}
      </Container>
    </section>
  );
}
