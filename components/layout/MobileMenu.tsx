"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { currentNavLocation, type NavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  onClose: (restoreFocus?: boolean) => void;
  items: NavItem[];
  contactAction: NavItem | null;
  currentPath: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  restoreFocusRef: React.RefObject<boolean>;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const INERT_TARGET_SELECTORS = ["#main-content", "#site-footer", ".skip-link"];

export function MobileMenu({
  id,
  isOpen,
  onClose,
  items,
  contactAction,
  currentPath,
  triggerRef,
  restoreFocusRef,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        if (restoreFocusRef.current) {
          triggerRef.current?.focus();
        }
      }
      return;
    }

    wasOpenRef.current = true;

    const inertTargets: HTMLElement[] = [];
    for (const selector of INERT_TARGET_SELECTORS) {
      const el = document.querySelector<HTMLElement>(selector);
      if (el && !el.hasAttribute("inert")) {
        el.setAttribute("inert", "");
        inertTargets.push(el);
      }
    }

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      firstLinkRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose(true);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const panel = panelRef.current;
      const trigger = triggerRef.current;
      const panelFocusables = panel
        ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
        : [];
      const focusables = trigger
        ? [trigger, ...panelFocusables]
        : panelFocusables;

      if (focusables.length === 0) {
        return;
      }

      const active = document.activeElement as HTMLElement | null;
      const currentIndex = active ? focusables.indexOf(active) : -1;

      event.preventDefault();

      if (event.shiftKey) {
        if (currentIndex <= 0) {
          focusables[focusables.length - 1]?.focus();
        } else {
          focusables[currentIndex - 1]?.focus();
        }
      } else {
        if (currentIndex === -1) {
          (panelFocusables[0] ?? focusables[0])?.focus();
        } else if (currentIndex >= focusables.length - 1) {
          focusables[0]?.focus();
        } else {
          focusables[currentIndex + 1]?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = previousOverflow;
      for (const el of inertTargets) {
        el.removeAttribute("inert");
      }
    };
  }, [isOpen, onClose, triggerRef, restoreFocusRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => onClose(true)}
        className="fixed inset-0 top-[var(--header-height)] z-[var(--z-backdrop)] bg-[var(--color-ink)]/15 backdrop-blur-[2px] md:hidden"
      />

      {/* Expandable menu surface */}
      <div
        ref={panelRef}
        id={id}
        className="fixed inset-x-0 top-[var(--header-height)] max-h-[calc(100dvh-var(--header-height))] overflow-y-auto z-[var(--z-menu)] border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] shadow-[0_16px_40px_rgba(25,24,36,0.08)] md:hidden"
      >
        <nav aria-label="Primary" className="px-[var(--gutter-inline)] py-5">
          <ul className="flex flex-col gap-1">
            {items.map((item, index) => {
              const isCurrent = currentNavLocation(item, currentPath);
              return (
                <li key={item.id}>
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    aria-current={isCurrent}
                    onClick={() => onClose(false)}
                    className={cn(
                      "flex min-h-[48px] items-center justify-between rounded-xl px-3 text-[1.125rem] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                      isCurrent
                        ? "font-semibold text-[var(--color-ink)] bg-[var(--color-surface-subtle)]"
                        : "font-medium text-[var(--color-body)] hover:bg-[var(--color-surface-subtle)] hover:text-[var(--color-ink)]"
                    )}
                  >
                    <span
                      className={cn(
                        isCurrent &&
                          "underline decoration-[var(--color-iris)] decoration-[1.5px] underline-offset-[6px]"
                      )}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {contactAction && (
            <div className="mt-4 pt-4 border-t border-[var(--color-border-subtle)]">
              <Button
                href={contactAction.href}
                variant="primary"
                size="compact"
                className="w-full"
                onClick={() => onClose(false)}
              >
                {contactAction.label}
              </Button>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
