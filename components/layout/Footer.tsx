import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/ui/Container";
import { companyCopy } from "@/content/company";
import {
  footerLegalLinks,
  footerProductLinks,
  footerSiteLinks,
  getAvailableLinks,
} from "@/content/navigation";
import { siteConfig } from "@/content/site-config";

export function Footer() {
  const siteLinks = getAvailableLinks(footerSiteLinks);
  const productLinks = getAvailableLinks(footerProductLinks);
  const legalLinks = getAvailableLinks(footerLegalLinks);
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="site-footer"
      className="border-t border-[var(--color-border-subtle)] bg-[var(--color-white)]"
    >
      <Container>
        <div className="py-14 md:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
            {/* Brand & ownership */}
            <div className="flex flex-col items-start gap-5">
              <Link
                href="/"
                aria-label="Rwaq Falak — Home"
                className="inline-flex min-h-[44px] items-center rounded-md py-1"
              >
                <BrandLogo
                  variant="lockup"
                  className="w-[144px] md:w-[156px]"
                  decorative
                />
              </Link>
              <p className="max-w-[26rem] text-[1rem] leading-[1.6] text-[var(--color-body)]">
                {companyCopy.footer.ownershipStatement}
              </p>
            </div>

            {/* Navigation columns */}
            <div className="grid grid-cols-2 gap-8 sm:gap-12">
              <nav aria-label="Company links">
                <h2 className="section-eyebrow mb-4">
                  {companyCopy.footer.companyHeading}
                </h2>
                <ul className="flex flex-col gap-1">
                  {siteLinks.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-[var(--color-ink)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Rwaq Meet links">
                <h2 className="section-eyebrow mb-4">
                  {companyCopy.footer.productHeading}
                </h2>
                <ul className="flex flex-col gap-1">
                  {productLinks.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-medium text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-[var(--color-ink)]"
                      >
                        <span>{item.label}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.8}
                          className="h-3.5 w-3.5 shrink-0 text-[var(--color-quiet)] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-ink)]"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          {/* Bottom copyright & conditional legal bar */}
          <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border-subtle)] pt-7 text-[0.875rem] text-[var(--color-quiet)] sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} {siteConfig.companyName}. All rights
              reserved.
            </p>
            {legalLinks.length > 0 && (
              <nav aria-label="Legal links">
                <ul className="flex flex-wrap items-center gap-6">
                  {legalLinks.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center text-[0.875rem] text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-[var(--color-ink)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
