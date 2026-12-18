import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OrbitalArtwork } from "@/components/brand/OrbitalArtwork";
import { cloudPartnersCopy, cloudProviders } from "@/content/cloud-providers";

export function CloudPartners() {
  return (
    <section
      id={cloudPartnersCopy.id}
      aria-labelledby="cloud-partners-heading"
      className="py-[var(--section-space)] bg-[var(--color-white)] border-t border-[var(--color-border-subtle)]"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] lg:items-start lg:gap-20">
          {/* Left column: Label, Heading, Supporting copy, Static orbital artwork */}
          <div className="flex flex-col items-start">
            <SectionHeading
              eyebrow={cloudPartnersCopy.eyebrow}
              primary={cloudPartnersCopy.headingPrimary}
              secondary={cloudPartnersCopy.headingSecondary}
              description={cloudPartnersCopy.description}
              headingId="cloud-partners-heading"
              className="max-w-[26rem]"
            />

            <div className="mt-10 md:mt-14 w-full max-w-[472px]">
              <OrbitalArtwork variant="cloud-partners" />
            </div>
          </div>

          {/* Right column: Five aligned provider rows with fine horizontal rules */}
          <dl className="w-full border-t border-[var(--color-border-subtle)]">
            {cloudProviders.map((provider) => (
              <div
                key={provider.id}
                className="flex flex-col gap-1 border-b border-[var(--color-border-subtle)] py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 md:py-[26px]"
              >
                <dt className="text-[1.3125rem] md:text-[1.625rem] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
                  {provider.name}
                </dt>
                <dd className="text-[1rem] md:text-[1.125rem] font-[var(--weight-body)] leading-[1.45] text-[var(--color-body)] sm:text-end">
                  {provider.role}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
