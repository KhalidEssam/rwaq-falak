import { cn } from "@/lib/utils";

interface OrbitalArtworkProps {
  variant: "hero" | "cloud-partners" | "page";
  className?: string;
}

/**
 * Static decorative orbital arcs & Iris orbital point.
 * Exact curve geometry derived from:
 * - docs/brand/home-desktop.svg & home-mobile.svg
 * - docs/brand/cloud-partners.svg
 *
 * Always static (no floating or orbital animation) and hidden from assistive technology.
 */
export function OrbitalArtwork({ variant, className }: OrbitalArtworkProps) {
  if (variant === "cloud-partners") {
    return (
      <svg
        viewBox="0 0 476 116"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={cn(
          "block w-full max-w-[476px] h-auto select-none pointer-events-none",
          className
        )}
      >
        <path
          d="M2 94Q182 2 474 58"
          stroke="var(--color-orbit-soft)"
          strokeWidth="1.2"
        />
        <path
          d="M2 110Q182 18 474 74"
          stroke="var(--color-orbit-soft)"
          strokeWidth="1.2"
        />
        <circle cx="296" cy="39" r="6" fill="var(--color-iris)" />
      </svg>
    );
  }

  if (variant === "page") {
    return (
      <svg
        viewBox="0 0 360 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={cn(
          "block w-full max-w-[360px] h-auto select-none pointer-events-none",
          className
        )}
      >
        <path
          d="M12 104Q170 8 348 52"
          stroke="var(--color-orbit-soft)"
          strokeWidth="1.15"
        />
        <path
          d="M12 118Q170 22 348 66"
          stroke="var(--color-orbit-soft)"
          strokeWidth="1.15"
        />
        <circle cx="238" cy="36" r="5.5" fill="var(--color-iris)" />
      </svg>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none overflow-hidden w-full",
        className
      )}
    >
      {/* Desktop orbital arcs */}
      <svg
        viewBox="0 0 1440 164"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
        className="hidden md:block w-full h-[120px] lg:h-[150px]"
      >
        <g stroke="var(--color-iris)" strokeOpacity="0.19" strokeWidth="1.15">
          <ellipse
            cx="714"
            cy="460"
            rx="958"
            ry="413"
            transform="rotate(-4 714 460)"
          />
          <ellipse
            cx="714"
            cy="492"
            rx="958"
            ry="418"
            transform="rotate(-4 714 492)"
          />
        </g>
        <circle cx="995" cy="50" r="7" fill="var(--color-iris)" />
      </svg>

      {/* Mobile orbital arcs */}
      <svg
        viewBox="0 0 390 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
        className="block md:hidden w-full h-[92px]"
      >
        <g stroke="var(--color-iris)" strokeOpacity="0.24" strokeWidth="1.1">
          <path d="M-30 98Q172 -7 430 39" />
          <path d="M-30 113Q172 8 430 54" />
        </g>
        <circle cx="313" cy="26" r="5" fill="var(--color-iris)" />
      </svg>
    </div>
  );
}
