import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { companyPageCopy } from "@/content/company";
import styles from "@/components/ui/PageHero.module.css";

export function CompanyHero() {
  const { hero } = companyPageCopy;

  return (
    <section aria-labelledby="company-hero-heading" className={styles.pageHero}>
      <Container className="grid items-center gap-10 py-10 md:grid-cols-[1.15fr_1fr] md:py-16 lg:gap-16">
        <div>
          <p className="section-eyebrow mb-4">{hero.eyebrow}</p>
          <h1 id="company-hero-heading" className="page-hero-heading">
            <span className="font-[var(--weight-display)]">{hero.headingPrimary}</span>{" "}
            <em className="display-italic">{hero.headingSecondary}</em>
          </h1>
          <p className="hero-lead mt-6 max-w-[36rem]">{hero.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 md:mt-8">
            <Button href={hero.primaryCta.href} external>
              {hero.primaryCta.label}
            </Button>
            <TextLink href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </TextLink>
          </div>
        </div>
        <div className="relative isolate mx-auto w-full max-w-[24rem] lg:max-w-none">
          <svg
            aria-hidden="true"
            viewBox="0 0 520 360"
            className="absolute inset-0 -z-10 my-auto w-full text-[var(--color-iris)]"
          >
            <ellipse cx="260" cy="180" rx="190" ry="165" fill="var(--color-lilac)" />
            <g transform="rotate(-20 260 180)">
              <ellipse cx="260" cy="180" rx="267" ry="90" fill="none" stroke="currentColor" strokeOpacity=".42" />
              <circle cx="14" cy="215" r="6" fill="currentColor" />
            </g>
          </svg>
          <Image
            src="/brand/khaled-esam.webp"
            alt={hero.portraitAlt}
            width={1080}
            height={864}
            priority
            unoptimized
            className="mx-auto h-auto w-[92%]"
          />
        </div>
      </Container>
    </section>
  );
}
