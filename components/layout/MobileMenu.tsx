"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import type { NavItem } from "@/content/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
  contactAction: NavItem | null;
  currentPath: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({
  id,
  isOpen,
  onClose,
  items,
  contactAction,
  currentPath,
  triggerRef,
}: MobileMenuProps) {
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const frame = requestAnimationFrame(() => {
        firstLinkRef.current?.focus();
      });

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener("keydown", handleKeyDown);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 top-[76px] z-[var(--z-backdrop)] bg-[var(--color-ink)]/15 backdrop-blur-[2px] md:hidden"
      />

      {/* Expandable menu surface */}
      <div
        id={id}
        role="region"
        aria-label="Mobile navigation"
        className="fixed inset-x-0 top-[76px] z-[var(--z-menu)] border-b border-[var(--color-border-subtle)] bg-[var(--color-white)] shadow-[0_16px_40px_rgba(25,24,36,0.08)] md:hidden"
      >
        <nav aria-label="Primary" className="px-[var(--gutter-inline)] py-5">
          <ul className="flex flex-col gap-1">
            {items.map((item, index) => {
              const isCurrent = item.href === currentPath;
              return (
                <li key={item.id}>
                  <Link
                    ref={index === 0 ? firstLinkRef : undefined}
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={onClose}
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
                onClick={onClose}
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
