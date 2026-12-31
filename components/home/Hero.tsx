import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { OrbitalArtwork } from "@/components/brand/OrbitalArtwork";
import { ShowcaseSlider } from "./ShowcaseSlider";
import { technologies, technologySectionCopy } from "@/content/technologies";
import { companyCopy } from "@/content/company";
import styles from "./Hero.module.css";

const NO_JS_SLIDER_CSS =
  "[data-slider-control]{display:none!important}[data-slider-track]{flex-wrap:wrap;justify-content:center;overflow:visible;row-gap:.5rem}[data-slider-track]>li{flex:0 0 auto;padding-inline:1rem}";

export function Hero() {
  const { hero } = companyCopy;

  return (
    <section aria-labelledby="hero-heading" className={styles.heroBand}>
      <noscript>
        <style dangerouslySetInnerHTML={{ __html: NO_JS_SLIDER_CSS }} />
      </noscript>

      {/* Main white hero block */}
      <Container>
        <div className="flex flex-col items-center text-center pt-14 pb-10 sm:pt-16 sm:pb-12 md:pt-[76px] md:pb-10">
          <h1 id="hero-heading" className="hero-heading max-w-[16ch] sm:max-w-none">
            <span className="block font-[var(--weight-display)] text-[var(--color-ink)]">
              {hero.headingPrimary}
            </span>
            <span className="block display-italic mt-1">
              {hero.headingSecondary}
            </span>
          </h1>

          <p className="hero-lead mt-6 md:mt-7 max-w-[20rem] sm:max-w-[38.75rem] text-balance">
            {hero.description}
          </p>

          <div className="mt-8 md:mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-3.5">
            <Button
              href={hero.primaryCta.href}
              variant="primary"
              className="w-full max-w-[16rem] sm:w-auto sm:max-w-none"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              href={hero.secondaryCta.href}
              variant="secondary"
              className="w-full max-w-[16rem] sm:w-auto sm:max-w-none"
            >
              {hero.secondaryCta.label}
            </Button>
          </div>
        </div>
      </Container>

      {/* Atmospheric Apricot + Lilac wash with Technology Slider & static orbital arcs */}
      <div className={styles.atmosphericWash}>
        <div className="pt-4 pb-6 md:pt-6 md:pb-8">
          <ShowcaseSlider kind="tool" items={technologies} copy={technologySectionCopy} />
        </div>
        <div className={styles.heroOrbitFade}>
          <OrbitalArtwork variant="hero" />
        </div>
      </div>
    </section>
  );
}
