import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/ui/Container";
import { companyCopy } from "@/content/company";
import {
  footerCompanyLinks,
  footerPlatformLinks,
  getAvailableLinks,
} from "@/content/navigation";
import { siteConfig } from "@/content/site-config";

export function Footer() {
  const companyLinks = getAvailableLinks(footerCompanyLinks);
  const platformLinks = getAvailableLinks(footerPlatformLinks);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-white)]">
      <Container>
        <div className="py-14 md:py-20">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
            {/* Brand & ownership */}
            <div className="flex flex-col items-start gap-5">
              <Link
                href="/"
                aria-label="Rwaq Falak — Home"
                className="inline-flex items-center rounded-md py-1"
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
              <p className="text-[0.9375rem] leading-[1.6] text-[var(--color-quiet)]">
                {companyCopy.footer.supportNote}{" "}
                <a
                  href={siteConfig.productSupportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link inline-flex items-center gap-1"
                >
                  <span>{companyCopy.footer.supportLinkLabel}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0"
                    strokeWidth={1.9}
                  />
                </a>
              </p>
            </div>

            {/* Navigation columns */}
            <div className="grid grid-cols-2 gap-8 sm:gap-12">
              <nav aria-label="Company links">
                <h2 className="section-eyebrow mb-4">
                  {companyCopy.footer.companyHeading}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {companyLinks.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[36px] items-center text-[0.9375rem] font-medium text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-[var(--color-ink)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Platform links">
                <h2 className="section-eyebrow mb-4">
                  {companyCopy.footer.platformHeading}
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {platformLinks.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex min-h-[36px] items-center gap-1.5 text-[0.9375rem] font-medium text-[var(--color-body)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-[var(--color-ink)]"
                      >
                        <span>{item.label}</span>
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

          {/* Bottom legal / copyright bar */}
          <div className="mt-12 flex flex-col gap-3 border-t border-[var(--color-border-subtle)] pt-7 text-[0.875rem] text-[var(--color-quiet)] sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {currentYear} {siteConfig.companyName}. All rights
              reserved.
            </p>
            <p>{siteConfig.companyName}</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
