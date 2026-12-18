import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "default" | "compact";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-ink)] text-[var(--color-white)] border border-transparent hover:bg-[var(--color-ink-hover)] active:scale-[0.985]",
  secondary:
    "bg-[var(--color-white)] text-[var(--color-ink)] border border-[var(--color-outline)] hover:border-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.985]",
};

const sizeStyles: Record<ButtonSize, string> = {
  default:
    "min-h-[52px] md:min-h-[58px] px-7 md:px-8 text-[1rem] md:text-[1.0625rem]",
  compact: "min-h-[46px] px-6 text-[0.9375rem]",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  external = false,
  className,
  onClick,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-medium tracking-[-0.01em] whitespace-nowrap",
    "transition-[background-color,border-color,color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)]",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const content = (
    <>
      <span>{children}</span>
      {external && (
        <>
          <span className="sr-only"> (opens in a new tab)</span>
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={1.9}
            className="h-[18px] w-[18px] shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </>
      )}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
