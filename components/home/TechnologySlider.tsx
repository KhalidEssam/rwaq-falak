"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  technologies,
  technologySectionCopy,
} from "@/content/technologies";
import { cn } from "@/lib/utils";
import styles from "./Hero.module.css";

const SLIDE_DURATION_MS = 280;

function easeOutCubic(progress: number): number {
  return 1 - Math.pow(1 - progress, 3);
}

export function TechnologySlider() {
  const listRef = useRef<HTMLUListElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(6);
  const [announcement, setAnnouncement] = useState("");

  const totalItems = technologies.length;
  const maxIndex = Math.max(0, totalItems - visibleCount);
  const showControls = maxIndex > 0;

  // Keep visibleCount synchronized with CSS container query layout
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const firstItem = list.firstElementChild as HTMLElement | null;
      if (!firstItem || list.clientWidth === 0) return;

      const itemWidth = firstItem.getBoundingClientRect().width;
      if (itemWidth <= 0) return;

      const computedVisible = Math.min(
        totalItems,
        Math.max(1, Math.round(list.clientWidth / itemWidth))
      );

      setVisibleCount(computedVisible);
      setActiveIndex((prev) =>
        Math.min(prev, Math.max(0, totalItems - computedVisible))
      );
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [totalItems]);

  // Cancel any in-flight scroll animation on unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const announceRange = useCallback(
    (startIdx: number, visible: number) => {
      const endIdx = Math.min(totalItems - 1, startIdx + visible - 1);
      const firstTool = technologies[startIdx]?.name;
      const lastTool = technologies[endIdx]?.name;

      if (!firstTool || !lastTool) return;

      if (startIdx === endIdx) {
        setAnnouncement(
          `Showing tool ${startIdx + 1} of ${totalItems}: ${firstTool}`
        );
      } else {
        setAnnouncement(
          `Showing tools ${startIdx + 1} to ${endIdx + 1} of ${totalItems}: ${firstTool} through ${lastTool}`
        );
      }
    },
    [totalItems]
  );

  const animateScrollToIndex = useCallback(
    (targetIndex: number) => {
      const list = listRef.current;
      if (!list) return;

      const firstItem = list.firstElementChild as HTMLElement | null;
      if (!firstItem) return;

      const itemWidth = firstItem.getBoundingClientRect().width;
      const targetLeft = Math.round(targetIndex * itemWidth);
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      if (prefersReducedMotion) {
        list.style.scrollSnapType = "none";
        list.scrollLeft = targetLeft;
        requestAnimationFrame(() => {
          list.style.scrollSnapType = "";
        });
        return;
      }

      const startLeft = list.scrollLeft;
      const delta = targetLeft - startLeft;

      if (Math.abs(delta) < 1) {
        return;
      }

      isProgrammaticScrollRef.current = true;
      list.style.scrollSnapType = "none";
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / SLIDE_DURATION_MS);
        list.scrollLeft = startLeft + delta * easeOutCubic(progress);

        if (progress < 1) {
          animationFrameRef.current = requestAnimationFrame(step);
        } else {
          list.scrollLeft = targetLeft;
          list.style.scrollSnapType = "";
          animationFrameRef.current = null;
          isProgrammaticScrollRef.current = false;
        }
      };

      animationFrameRef.current = requestAnimationFrame(step);
    },
    []
  );

  const navigate = useCallback(
    (direction: -1 | 1) => {
      if (maxIndex === 0) return;

      const nextIndex =
        direction === 1
          ? activeIndex >= maxIndex
            ? 0
            : activeIndex + 1
          : activeIndex <= 0
            ? maxIndex
            : activeIndex - 1;

      setActiveIndex(nextIndex);
      animateScrollToIndex(nextIndex);
      announceRange(nextIndex, visibleCount);
    },
    [activeIndex, maxIndex, animateScrollToIndex, announceRange, visibleCount]
  );

  // Sync activeIndex when user scrolls via touch swipe or trackpad
  const handleScroll = useCallback(() => {
    if (isProgrammaticScrollRef.current) return;
    const list = listRef.current;
    if (!list) return;

    const firstItem = list.firstElementChild as HTMLElement | null;
    if (!firstItem) return;

    const itemWidth = firstItem.getBoundingClientRect().width;
    if (itemWidth <= 0) return;

    const nearest = Math.round(list.scrollLeft / itemWidth);
    const clamped = Math.min(maxIndex, Math.max(0, nearest));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  }, [activeIndex, maxIndex]);

  const handleRegionKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigate(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigate(1);
      }
    },
    [navigate]
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={technologySectionCopy.regionLabel}
      onKeyDown={handleRegionKeyDown}
      className="w-full"
    >
      <Container>
        <div className="flex flex-col items-center">
          <h2 className="section-eyebrow mb-7 md:mb-8">
            {technologySectionCopy.eyebrow}
          </h2>

          <div className="flex w-full items-center gap-2 sm:gap-4 md:gap-6">
            {showControls && (
              <button
                type="button"
                aria-label={technologySectionCopy.previousLabel}
                onClick={() => navigate(-1)}
                className={cn(
                  "inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full",
                  "bg-[var(--color-white)] border border-[var(--color-outline)] text-[var(--color-ink)]",
                  "transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                  "hover:border-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.96]"
                )}
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  strokeWidth={1.7}
                />
              </button>
            )}

            <div className={styles.sliderViewportWrap}>
              <ul
                ref={listRef}
                onScroll={handleScroll}
                aria-label="Technologies"
                className={cn(styles.sliderTrack, "scrollbar-none")}
              >
                {technologies.map((tool) => (
                  <li key={tool.id} className={styles.sliderItem}>
                    <span className="tech-name">{tool.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            {showControls && (
              <button
                type="button"
                aria-label={technologySectionCopy.nextLabel}
                onClick={() => navigate(1)}
                className={cn(
                  "inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full",
                  "bg-[var(--color-white)] border border-[var(--color-outline)] text-[var(--color-ink)]",
                  "transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                  "hover:border-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.96]"
                )}
              >
                <ArrowRight
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  strokeWidth={1.7}
                />
              </button>
            )}
          </div>

          {/* Polite live region for manual navigation changes */}
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            {announcement}
          </p>
        </div>
      </Container>
    </div>
  );
}
