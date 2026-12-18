import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  size?: "default" | "wide";
  className?: string;
}

export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[var(--gutter-inline)]",
        size === "wide"
          ? "max-w-[calc(var(--header-max)+2*var(--gutter-inline))]"
          : "max-w-[calc(var(--container-max)+2*var(--gutter-inline))]",
        className
      )}
    >
      {children}
    </div>
  );
}
