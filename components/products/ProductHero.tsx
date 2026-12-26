import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { productsCopy } from "@/content/products";

export function ProductHero() {
  const { hero, youta } = productsCopy;

  return (
    <PageHero
      eyebrow={hero.eyebrow}
      primary={hero.headingPrimary}
      secondary={hero.headingSecondary}
      description={hero.description}
      headingId="products-hero-heading"
    >
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
        <Button href={hero.primaryCta.href} variant="primary">
          {hero.primaryCta.label}
        </Button>
        <Button href={youta.explore.href} variant="secondary">
          {youta.explore.label}
        </Button>
        <Button href={hero.secondaryCta.href} variant="secondary">
          {hero.secondaryCta.label}
        </Button>
      </div>
    </PageHero>
  );
}
