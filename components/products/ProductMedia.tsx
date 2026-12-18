import Image from "next/image";
import { cn } from "@/lib/utils";

export interface ProductMediaAsset {
  desktopSrc: string;
  desktopAlt: string;
  desktopWidth: number;
  desktopHeight: number;
  mobileSrc?: string;
  mobileAlt?: string;
  mobileWidth?: number;
  mobileHeight?: number;
  caption?: string;
}

interface ProductMediaProps {
  media?: ProductMediaAsset;
  className?: string;
}

/**
 * Reusable media figure for approved Rwaq Meet product captures.
 * Renders nothing when no approved captures are supplied, avoiding empty frames.
 */
export function ProductMedia({ media, className }: ProductMediaProps) {
  if (!media) {
    return null;
  }

  return (
    <figure className={cn("mt-14 md:mt-20", className)}>
      <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-subtle)]">
        <Image
          src={media.desktopSrc}
          alt={media.desktopAlt}
          width={media.desktopWidth}
          height={media.desktopHeight}
          sizes="(min-width: 1280px) 1200px, (min-width: 768px) 92vw, 100vw"
          className="block w-full h-auto"
        />
        {media.mobileSrc && media.mobileWidth && media.mobileHeight && (
          <div className="hidden md:block absolute end-6 bottom-6 w-[220px] overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-white)] shadow-[0_20px_50px_rgba(25,24,36,0.14)]">
            <Image
              src={media.mobileSrc}
              alt={media.mobileAlt ?? ""}
              width={media.mobileWidth}
              height={media.mobileHeight}
              sizes="220px"
              className="block w-full h-auto"
            />
          </div>
        )}
      </div>
      {media.caption && (
        <figcaption className="mt-4 text-[0.9375rem] text-[var(--color-quiet)]">
          {media.caption}
        </figcaption>
      )}
    </figure>
  );
}
