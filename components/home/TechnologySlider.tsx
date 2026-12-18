"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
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

function readVisibleCount(list: HTMLUListElement): number {
  const raw = getComputedStyle(list).getPropertyValue("--slider-visible");
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

function isRtlDirection(list: HTMLUListElement): boolean {
  return getComputedStyle(list).direction === "rtl";
}

function getScrollOffset(list: HTMLUListElement): number {
  return Math.abs(list.scrollLeft);
}

function setScrollOffset(list: HTMLUListElement, offset: number): void {
  list.scrollLeft = isRtlDirection(list) ? -offset : offset;
}

export function TechnologySlider() {
  const eyebrowId = useId();
  const listRef = useRef<HTMLUListElement | null>(null);
  const activeIndexRef = useRef(0);
  const visibleCountRef = useRef(6);
  const animRef = useRef<{
    frame: number | null;
    snapRestoreFrame: number | null;
    target: number | null;
  }>({
    frame: null,
    snapRestoreFrame: null,
    target: null,
  });
  const settleTimerRef = useRef<number | null>(null);
  const lastAnnouncementRef = useRef("");

  const [visibleCount, setVisibleCount] = useState(6);
  const [announcement, setAnnouncement] = useState("");

  const totalItems = technologies.length;
  const maxIndex = Math.max(0, totalItems - visibleCount);
  const showControls = maxIndex > 0;

  const getSlotWidth = useCallback(
    (list: HTMLUListElement, count: number): number => {
      return count > 0 ? list.clientWidth / count : list.clientWidth;
    },
    []
  );

  const indexFromScroll = useCallback(
    (list: HTMLUListElement, count: number): number => {
      const slot = getSlotWidth(list, count);
      if (slot <= 0) return 0;
      const maxIdx = Math.max(0, totalItems - count);
      const nearest = Math.round(getScrollOffset(list) / slot);
      return Math.min(maxIdx, Math.max(0, nearest));
    },
    [getSlotWidth, totalItems]
  );

  const stopAnimation = useCallback(() => {
    if (animRef.current.frame !== null) {
      cancelAnimationFrame(animRef.current.frame);
      animRef.current.frame = null;
    }
    if (animRef.current.snapRestoreFrame !== null) {
      cancelAnimationFrame(animRef.current.snapRestoreFrame);
      animRef.current.snapRestoreFrame = null;
    }
    animRef.current.target = null;
    if (listRef.current) {
      listRef.current.style.scrollSnapType = "";
    }
  }, []);

  const commit = useCallback(
    (index: number, announce: boolean) => {
      activeIndexRef.current = index;

      if (!announce) {
        return;
      }

      const visible = visibleCountRef.current;
      const endIdx = Math.min(totalItems - 1, index + visible - 1);
      const firstTool = technologies[index]?.name;
      const lastTool = technologies[endIdx]?.name;

      if (!firstTool || !lastTool) {
        return;
      }

      const message =
        index === endIdx
          ? `Showing tool ${index + 1} of ${totalItems}: ${firstTool}`
          : `Showing tools ${index + 1} to ${endIdx + 1} of ${totalItems}: ${firstTool} through ${lastTool}`;

      if (message !== lastAnnouncementRef.current) {
        lastAnnouncementRef.current = message;
        setAnnouncement(message);
      }
    },
    [totalItems]
  );

  const settleFromScroll = useCallback(() => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (animRef.current.frame !== null) {
      return;
    }
    const list = listRef.current;
    if (!list) {
      return;
    }
    const idx = indexFromScroll(list, visibleCountRef.current);
    if (idx !== activeIndexRef.current) {
      commit(idx, true);
    }
  }, [commit, indexFromScroll]);

  const scrollToIndex = useCallback(
    (targetIndex: number, announce: boolean) => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }

      stopAnimation();

      const list = listRef.current;
      if (!list) {
        return;
      }

      const count = visibleCountRef.current;
      const targetOffset = Math.round(targetIndex * getSlotWidth(list, count));
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        list.style.scrollSnapType = "none";
        setScrollOffset(list, targetOffset);
        commit(targetIndex, announce);
        animRef.current.snapRestoreFrame = requestAnimationFrame(() => {
          animRef.current.snapRestoreFrame = null;
          if (listRef.current) {
            listRef.current.style.scrollSnapType = "";
          }
        });
        return;
      }

      const startOffset = getScrollOffset(list);
      const delta = targetOffset - startOffset;

      if (Math.abs(delta) < 1) {
        setScrollOffset(list, targetOffset);
        commit(targetIndex, announce);
        return;
      }

      animRef.current.target = targetIndex;
      list.style.scrollSnapType = "none";
      const startTime = performance.now();

      const step = (now: number) => {
        const currentList = listRef.current;
        if (!currentList) {
          stopAnimation();
          return;
        }

        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / SLIDE_DURATION_MS);
        setScrollOffset(
          currentList,
          startOffset + delta * easeOutCubic(progress)
        );

        if (progress < 1) {
          animRef.current.frame = requestAnimationFrame(step);
        } else {
          setScrollOffset(currentList, targetOffset);
          stopAnimation();
          commit(targetIndex, announce);
        }
      };

      animRef.current.frame = requestAnimationFrame(step);
    },
    [commit, getSlotWidth, stopAnimation]
  );

  const navigate = useCallback(
    (direction: -1 | 1) => {
      const count = visibleCountRef.current;
      const maxIdx = Math.max(0, totalItems - count);
      if (maxIdx === 0) {
        return;
      }

      const list = listRef.current;
      const current =
        animRef.current.target !== null
          ? animRef.current.target
          : list
            ? indexFromScroll(list, count)
            : activeIndexRef.current;

      const nextIndex =
        direction === 1
          ? current >= maxIdx
            ? 0
            : current + 1
          : current <= 0
            ? maxIdx
            : current - 1;

      scrollToIndex(nextIndex, true);
    },
    [indexFromScroll, scrollToIndex, totalItems]
  );

  // Synchronize visibleCount, active index, and scrollLeft on mount and resize
  useEffect(() => {
    const list = listRef.current;
    if (!list) {
      return;
    }

    const syncLayout = () => {
      if (list.clientWidth === 0) {
        return;
      }

      const n = readVisibleCount(list);
      const pending = animRef.current.target;
      const hadPending = pending !== null;
      const maxIdx = Math.max(0, totalItems - n);

      stopAnimation();

      const idx = Math.min(
        maxIdx,
        Math.max(0, pending ?? activeIndexRef.current)
      );

      visibleCountRef.current = n;
      setVisibleCount(n);

      setScrollOffset(list, Math.round(idx * getSlotWidth(list, n)));
      commit(idx, hadPending);
    };

    syncLayout();

    const observer = new ResizeObserver(syncLayout);
    observer.observe(list);
    list.addEventListener("scrollend", settleFromScroll);

    return () => {
      observer.disconnect();
      list.removeEventListener("scrollend", settleFromScroll);
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      stopAnimation();
    };
  }, [commit, getSlotWidth, settleFromScroll, stopAnimation, totalItems]);

  const handleScroll = useCallback(() => {
    if (animRef.current.frame !== null) {
      return;
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = window.setTimeout(settleFromScroll, 150);
  }, [settleFromScroll]);

  const handleRegionKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }
      const rtl = listRef.current ? isRtlDirection(listRef.current) : false;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigate(rtl ? 1 : -1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigate(rtl ? -1 : 1);
      }
    },
    [navigate]
  );

  return (
    <div
      role="region"
      aria-labelledby={eyebrowId}
      onKeyDown={handleRegionKeyDown}
      className="w-full"
    >
      <Container>
        <div className="flex flex-col items-center">
          <h2 id={eyebrowId} className="section-eyebrow mb-7 md:mb-8">
            {technologySectionCopy.eyebrow}
          </h2>

          <div className="flex w-full items-center gap-1 sm:gap-4 md:gap-6">
            {showControls && (
              <button
                type="button"
                data-slider-control=""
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
                tabIndex={0}
                data-slider-track=""
                onScroll={handleScroll}
                aria-label="Technologies"
                className={cn(styles.sliderTrack, "scrollbar-none rounded-md")}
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
                data-slider-control=""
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

          {/* Polite live region for settled manual navigation changes */}
          <p aria-live="polite" aria-atomic="true" className="sr-only">
            {announcement}
          </p>
        </div>
      </Container>
    </div>
  );
}
