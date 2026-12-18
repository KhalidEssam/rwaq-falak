import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { productsCopy } from "@/content/products";

export function ProductHero() {
  const { hero } = productsCopy;

  return (
    <PageHero
      eyebrow={hero.eyebrow}
      primary={hero.headingPrimary}
      secondary={hero.headingSecondary}
      description={hero.description}
      headingId="products-hero-heading"
    >
      <p className="inline-flex items-center gap-2.5 text-[0.9375rem] font-medium text-[var(--color-ink)]">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[var(--color-iris)] shrink-0"
        />
        <span>{hero.ownershipStatement}</span>
      </p>

      <div className="mt-7 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-3.5">
        <Button href={hero.primaryCta.href} variant="primary" external>
          {hero.primaryCta.label}
        </Button>
        <Button href={hero.secondaryCta.href} variant="secondary">
          {hero.secondaryCta.label}
        </Button>
      </div>
    </PageHero>
  );
}
