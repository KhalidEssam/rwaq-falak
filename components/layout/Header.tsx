"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import {
  currentNavLocation,
  getAvailableLinks,
  headerContactAction,
  primaryNavItems,
} from "@/content/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname() || "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const restoreFocusRef = useRef(true);
  const mobileMenuId = useId();

  const navItems = getAvailableLinks(primaryNavItems);

  const closeMenu = useCallback((restoreFocus = true) => {
    restoreFocusRef.current = restoreFocus;
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change without forcing focus back to the trigger
  useEffect(() => {
    closeMenu(false);
  }, [pathname, closeMenu]);

  // Close mobile menu if viewport expands past md breakpoint
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 48rem)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        closeMenu(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [closeMenu]);

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--z-sticky)] w-full transition-[background-color,border-color] duration-[var(--duration-ui)] ease-[var(--ease-out)]",
        isScrolled
          ? "bg-[var(--color-white)]/92 backdrop-blur-[10px] border-b border-[var(--color-border-subtle)]/80"
          : "bg-[var(--color-white)] border-b border-transparent"
      )}
    >
      <Container size="wide">
        <div className="flex h-[76px] md:h-[96px] items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-3 lg:gap-6">
          {/* Left: Approved horizontal logo */}
          <div className="flex items-center justify-start">
            <Link
              href="/"
              aria-label="Rwaq Falak — Home"
              className="inline-flex items-center rounded-md py-1.5 pe-2"
            >
              <BrandLogo
                variant="lockup"
                className="w-[140px] lg:w-[172px]"
                decorative
              />
            </Link>
          </div>

          {/* Center: Floating white navigation capsule (desktop) */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center justify-center"
          >
            <ul
              className={cn(
                "flex h-[48px] items-center gap-1 rounded-full bg-[var(--color-white)] border border-[var(--color-border-subtle)] px-2.5",
                "shadow-[0_2px_10px_rgba(25,24,36,0.03)]"
              )}
            >
              {navItems.map((item) => {
                const isCurrent = currentNavLocation(item, pathname);
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={isCurrent}
                      className={cn(
                        "inline-flex h-[44px] min-w-[44px] items-center justify-center rounded-full px-1.5 min-[850px]:px-2.5 lg:px-5 text-[0.9375rem] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                        isCurrent
                          ? "font-semibold text-[var(--color-ink)]"
                          : "font-[var(--weight-nav)] text-[var(--color-body)] hover:text-[var(--color-ink)]"
                      )}
                    >
                      <span
                        className={cn(
                          isCurrent &&
                            "underline decoration-[var(--color-iris)] decoration-[1.5px] underline-offset-[5px]"
                        )}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Conditional Contact button (desktop) / Menu trigger (mobile) */}
          <div className="flex items-center justify-end">
            {headerContactAction && (
              <div className="hidden md:block">
                <Button
                  href={headerContactAction.href}
                  variant="primary"
                  size="compact"
                >
                  {headerContactAction.label}
                </Button>
              </div>
            )}

            <button
              ref={triggerRef}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuId}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => {
                if (mobileMenuOpen) {
                  closeMenu(true);
                } else {
                  setMobileMenuOpen(true);
                }
              }}
              className={cn(
                "inline-flex md:hidden h-[44px] w-[44px] items-center justify-center rounded-full",
                "bg-[var(--color-surface-subtle)] text-[var(--color-ink)]",
                "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                "hover:bg-[var(--color-border-subtle)]/70"
              )}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                {mobileMenuOpen ? (
                  <path
                    d="M5 5L15 15M15 5L5 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M1 7H19M1 13H19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu
        id={mobileMenuId}
        isOpen={mobileMenuOpen}
        onClose={closeMenu}
        items={navItems}
        contactAction={headerContactAction}
        currentPath={pathname}
        triggerRef={triggerRef}
        restoreFocusRef={restoreFocusRef}
      />
    </header>
  );
}
