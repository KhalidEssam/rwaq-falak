"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Container } from "@/components/ui/Container";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "./Hero.module.css";

const SLIDE_DURATION_MS = 280;
const PIXELS_PER_SECOND = 32;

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

type Slide = { id: string; name: string; href?: string; logo?: string };

function SlideContent({ item, duplicate }: { item: Slide; duplicate?: boolean }) {
  if (!item.href) return <span className="tech-name">{item.name}</span>;
  return (
    <Link
      href={item.href}
      prefetch={false}
      tabIndex={duplicate ? -1 : undefined}
      className={styles.projectLink}
    >
      {item.logo ? (
        <Image
          src={item.logo}
          alt=""
          width={56}
          height={56}
          loading="eager"
          fetchPriority="low"
          unoptimized
        />
      ) : (
        <span aria-hidden className={styles.initial}>{item.name.slice(0, 1)}</span>
      )}
      <span dir="auto">{item.name}</span>
    </Link>
  );
}

export function ShowcaseSlider({ kind, items, copy }: {
  kind: "tool" | "project";
  items: Slide[];
  copy: {
    eyebrow: string;
    previousLabel: string;
    nextLabel: string;
    playLabel: string;
    pauseLabel: string;
  };
}) {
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
  const [paused, setPaused] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [first, setFirst] = useState(0);
  const firstRef = useRef(0);
  const loop = useRef<Animation | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const slides = [...items.slice(first), ...items.slice(0, first)];

  const totalItems = items.length;
  const maxIndex = Math.max(0, totalItems - visibleCount);
  const showControls = maxIndex > 0;

  const getSlotWidth = useCallback(
    (list: HTMLUListElement, count: number): number => {
      return count > 0 ? list.clientWidth / count : list.clientWidth;
    },
    [],
  );

  const indexFromScroll = useCallback(
    (list: HTMLUListElement, count: number): number => {
      const slot = getSlotWidth(list, count);
      if (slot <= 0) return 0;
      const maxIdx = Math.max(0, totalItems - count);
      const nearest = Math.round(getScrollOffset(list) / slot);
      return Math.min(maxIdx, Math.max(0, nearest));
    },
    [getSlotWidth, totalItems],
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
      const firstName = items[(firstRef.current + index) % totalItems]?.name;
      const lastName = items[(firstRef.current + endIdx) % totalItems]?.name;

      if (!firstName || !lastName) {
        return;
      }

      const message =
        index === endIdx
          ? `Showing ${kind} ${index + 1} of ${totalItems}: ${firstName}`
          : `Showing ${kind}s ${index + 1} to ${endIdx + 1} of ${totalItems}: ${firstName} through ${lastName}`;

      if (message !== lastAnnouncementRef.current) {
        lastAnnouncementRef.current = message;
        setAnnouncement(message);
      }
    },
    [items, kind, totalItems],
  );

  const settleFromScroll = useCallback(() => {
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
      settleTimerRef.current = null;
    }
    if (loop.current || animRef.current.frame !== null) {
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
        "(prefers-reduced-motion: reduce)",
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
          startOffset + delta * easeOutCubic(progress),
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
    [commit, getSlotWidth, stopAnimation],
  );

  // Transfer the current frame to the native, scroll-snapping list. At the
  // loop seam, rotate the real items so the visible slides stay together.
  const takeControl = useCallback(() => {
    const list = listRef.current;
    const animation = loop.current;
    if (!list || !animation) return;
    const count = visibleCountRef.current;
    const progress = animation.effect?.getComputedTiming().progress ?? 0;
    const position = Math.round(progress * totalItems) % totalItems;
    const index =
      position <= totalItems - count
        ? position
        : Math.floor((totalItems - count) / 2);
    firstRef.current = (firstRef.current + position - index) % totalItems;
    setFirst(firstRef.current);
    animation.cancel();
    loop.current = null;
    delete list.dataset.moving;
    setScrollOffset(list, index * getSlotWidth(list, count));
    commit(index, false);
    setPaused(true);
  }, [commit, getSlotWidth, totalItems]);

  const navigate = useCallback(
    (direction: -1 | 1) => {
      takeControl();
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
    [indexFromScroll, scrollToIndex, takeControl, totalItems],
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
        Math.max(0, pending ?? activeIndexRef.current),
      );

      visibleCountRef.current = n;
      setVisibleCount(n);

      if (loop.current) {
        const width = getSlotWidth(list, n) * totalItems;
        const progress = loop.current.effect?.getComputedTiming().progress ?? 0;
        const duration = (width * 1000) / PIXELS_PER_SECOND;
        loop.current.effect?.updateTiming({ duration });
        loop.current.currentTime = progress * duration;
        return;
      }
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

  useEffect(() => {
    const list = listRef.current!;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (media.matches) takeControl();
      setMotionAllowed(!media.matches);
    };
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry?.isIntersecting ?? false),
    );
    observer.observe(list.parentElement!);
    sync();
    media.addEventListener("change", sync);
    return () => {
      media.removeEventListener("change", sync);
      observer.disconnect();
    };
  }, [takeControl]);

  useEffect(() => {
    const list = listRef.current!;
    if (!motionAllowed || paused || !showControls || !list.animate) return;
    stopAnimation();
    const width = getSlotWidth(list, visibleCountRef.current) * totalItems;
    const offset = getScrollOffset(list);
    list.dataset.moving = "";
    const animation = list.animate(
      [
        { transform: "translateX(0)" },
        {
          transform: `translateX(calc(${isRtlDirection(list) ? 100 : -100}% * ${totalItems} / var(--slider-visible)))`,
        },
      ],
      { duration: (width * 1000) / PIXELS_PER_SECOND, iterations: Infinity },
    );
    animation.currentTime = (offset * 1000) / PIXELS_PER_SECOND;
    loop.current = animation;
    return () => {
      animation.cancel();
      loop.current = null;
      delete list.dataset.moving;
    };
  }, [
    getSlotWidth,
    motionAllowed,
    paused,
    showControls,
    stopAnimation,
    totalItems,
  ]);

  useEffect(() => {
    if (hovered || !inView) loop.current?.pause();
    else loop.current?.play();
  }, [hovered, inView, motionAllowed, paused, showControls, totalItems]);

  const handleScroll = useCallback(() => {
    if (loop.current || animRef.current.frame !== null) {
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

      if (event.target instanceof HTMLAnchorElement &&
          (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
        event.preventDefault();
        const links = listRef.current!.querySelectorAll<HTMLAnchorElement>(
          "li:not([aria-hidden]) a",
        );
        const step = (event.key === "ArrowRight") !== rtl ? 1 : -1;
        const next = Array.from(links).indexOf(event.target) + step;
        links[(next + links.length) % links.length]?.focus();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigate(rtl ? 1 : -1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        navigate(rtl ? -1 : 1);
      }
    },
    [navigate],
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
          <div className="relative mb-7 md:mb-8">
            <h2 id={eyebrowId} className="section-eyebrow">
              {copy.eyebrow}
            </h2>
            {motionAllowed && showControls && (
              <button
                type="button"
                className={styles.motionControl}
                aria-label={
                  paused
                    ? copy.playLabel
                    : copy.pauseLabel
                }
                onClick={() => (paused ? setPaused(false) : takeControl())}
              >
                {paused ? (
                  <Play aria-hidden size={15} />
                ) : (
                  <Pause aria-hidden size={15} />
                )}
              </button>
            )}
          </div>

          <div
            className="flex w-full items-center gap-1 sm:gap-4 md:gap-6"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={(event) => {
              // Don't rotate a clicked link away from the pointer at the loop seam.
              if (!(event.target instanceof HTMLAnchorElement) || event.target.matches(":focus-visible")) {
                takeControl();
              }
            }}
          >
            {showControls && (
              <button
                type="button"
                data-slider-control={kind}
                aria-label={copy.previousLabel}
                onClick={() => navigate(-1)}
                className={cn(
                  "inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full",
                  "bg-[var(--color-white)] border border-[var(--color-outline)] text-[var(--color-ink)]",
                  "transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                  "hover:border-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.96]",
                )}
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="h-[18px] w-[18px]"
                  strokeWidth={1.7}
                />
              </button>
            )}

            <div
              className={styles.sliderViewportWrap}
              onPointerDown={(event) => {
                if (!(event.target as Element).closest("a")) takeControl();
              }}
              onTouchStart={(event) => {
                const touch = event.touches[0];
                touchStart.current = loop.current && touch && event.touches.length === 1
                  ? { x: touch.clientX, y: touch.clientY }
                  : null;
              }}
              onTouchEnd={(event) => {
                // A gesture that starts on the moving track cannot use native
                // scrolling until after handoff. Subsequent swipes are native.
                const start = touchStart.current;
                touchStart.current = null;
                const end = event.changedTouches[0];
                if (!start || !end || !listRef.current) return;
                const dx = end.clientX - start.x;
                if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(end.clientY - start.y)) {
                  navigate((dx < 0) !== isRtlDirection(listRef.current) ? 1 : -1);
                }
              }}
              onWheel={(event) => {
                if (event.deltaX) takeControl();
              }}
            >
              <ul
                ref={listRef}
                tabIndex={0}
                data-slider-track={kind}
                onScroll={handleScroll}
                aria-label={kind === "tool" ? "Technologies" : "Portfolio projects"}
                className={cn(styles.sliderTrack, "scrollbar-none rounded-md")}
              >
                {/* Keep the snap targets stationary when the loop hands off at its seam. */}
                {slides.map((item, slot) => (
                  <li key={slot} className={styles.sliderItem}>
                    <SlideContent item={item} />
                  </li>
                ))}
                {motionAllowed &&
                  slides.slice(0, visibleCount).map((item) => (
                    <li
                      key={"loop-" + item.id}
                      aria-hidden="true"
                      className={styles.sliderItem}
                    >
                      <SlideContent item={item} duplicate />
                    </li>
                  ))}
              </ul>
            </div>

            {showControls && (
              <button
                type="button"
                data-slider-control={kind}
                aria-label={copy.nextLabel}
                onClick={() => navigate(1)}
                className={cn(
                  "inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full",
                  "bg-[var(--color-white)] border border-[var(--color-outline)] text-[var(--color-ink)]",
                  "transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)]",
                  "hover:border-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.96]",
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
