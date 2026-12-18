import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}

export function TextLink({
  href,
  children,
  external = false,
  className,
}: TextLinkProps) {
  const classes = cn(
    "editorial-link group inline-flex items-center gap-1.5 text-[1rem] font-medium",
    className
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        <span>{children}</span>
        <span className="sr-only"> (opens in a new tab)</span>
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.9}
          className="h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        strokeWidth={1.9}
        className="h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-0.5"
      />
    </Link>
  );
}
