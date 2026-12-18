import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { companyPageCopy } from "@/content/company";

export function CompanyHero() {
  const { hero } = companyPageCopy;

  return (
    <PageHero
      eyebrow={hero.eyebrow}
      primary={hero.headingPrimary}
      secondary={hero.headingSecondary}
      description={hero.description}
      headingId="company-hero-heading"
    >
      <Button href={hero.primaryCta.href} variant="primary">
        {hero.primaryCta.label}
      </Button>
    </PageHero>
  );
}
