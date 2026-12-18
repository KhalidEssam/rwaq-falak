import type { Metadata } from "next";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { OrbitalArtwork } from "@/components/brand/OrbitalArtwork";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="py-16 md:py-24 bg-[var(--color-white)]"
    >
      <Container>
        <div className="mx-auto flex max-w-[38rem] flex-col items-center text-center">
          <BrandLogo variant="mark" className="w-10 h-10" decorative />

          <div className="mt-6 w-[220px]">
            <OrbitalArtwork variant="page" />
          </div>

          <p className="section-eyebrow mt-6">404</p>

          <h1 id="not-found-heading" className="page-hero-heading mt-3">
            <span className="block font-[var(--weight-display)] text-[var(--color-ink)]">
              We couldn&apos;t find
            </span>
            <span className="block display-italic mt-1">that page.</span>
          </h1>

          <p className="body-copy mt-5 max-w-[30rem]">
            The page may have moved, or the address may be incorrect.
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-3.5">
            <Button
              href="/"
              variant="primary"
              className="w-full max-w-[220px] sm:w-auto sm:max-w-none"
            >
              Back to home
            </Button>
            <Button
              href="/products"
              variant="secondary"
              className="w-full max-w-[220px] sm:w-auto sm:max-w-none"
            >
              Explore products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
