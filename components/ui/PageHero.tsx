import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { OrbitalArtwork } from "@/components/brand/OrbitalArtwork";
import { cn } from "@/lib/utils";
import styles from "./PageHero.module.css";

interface PageHeroProps {
  eyebrow: string;
  primary: string;
  secondary?: string;
  description: string;
  headingId: string;
  children?: ReactNode;
  className?: string;
}

/**
 * Start-aligned hero for inner pages (/products, /company, /contact).
 * Preserves Urbanist upright + italic contrast while keeping clear
 * visual differentiation from the centered homepage hero.
 */
export function PageHero({
  eyebrow,
  primary,
  secondary,
  description,
  headingId,
  children,
  className,
}: PageHeroProps) {
  return (
    <section
      aria-labelledby={headingId}
      className={cn(styles.pageHero, className)}
    >
      <Container>
        <div className="relative pt-10 pb-14 md:pt-16 md:pb-20">
          <div className="max-w-[52rem]">
            <p className="section-eyebrow mb-4">{eyebrow}</p>

            <h1 id={headingId} className="page-hero-heading">
              <span className="block font-[var(--weight-display)] text-[var(--color-ink)]">
                {primary}
              </span>
              {secondary && (
                <span className="block display-italic mt-1">{secondary}</span>
              )}
            </h1>

            <p className="hero-lead mt-6 max-w-[38rem]">{description}</p>

            {children && <div className="mt-7 md:mt-8">{children}</div>}
          </div>

          <div className="hidden lg:block absolute bottom-2 end-0 w-[320px]">
            <OrbitalArtwork variant="page" />
          </div>
        </div>
      </Container>
    </section>
  );
}
