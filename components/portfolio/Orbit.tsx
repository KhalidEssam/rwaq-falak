"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Portfolio.module.css";

export function Orbit() {
  const planet = useRef<SVGCircleElement>(null);
  const orbit = useRef<Animation | null>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    if (!planet.current || !planet.current.animate) return;
    preference.addEventListener("change", sync);
    // Translate along the first ellipse in SVG units. The track stays still.
    const frames = Array.from({ length: 97 }, (_, i) => {
      const a = (2 * Math.PI * i) / 96;
      return {
        transform: `translate(${54 * (Math.cos(a) - 1)}px, ${24 * Math.sin(a)}px)`,
      };
    });
    const motion = planet.current.animate(frames, {
      duration: 8500,
      iterations: Infinity,
    });
    orbit.current = motion;
    if (planet.current.closest("button")?.matches(":hover")) motion.updatePlaybackRate(3);
    if (preference.matches) motion.pause();
    return () => {
      preference.removeEventListener("change", sync);
      motion.cancel();
      orbit.current = null;
    };
  }, []);

  useEffect(() => {
    if (paused || reduced) orbit.current?.pause();
    else orbit.current?.play();
  }, [paused, reduced]);

  const label = paused ? "Resume orbit" : "Pause orbit";
  return (
    <button
      type="button"
      className={styles.orbit}
      aria-label={label}
      title={reduced ? undefined : label}
      disabled={reduced}
      aria-hidden={reduced || undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") orbit.current?.updatePlaybackRate(3);
      }}
      onPointerLeave={() => orbit.current?.updatePlaybackRate(1)}
      onClick={() => setPaused((value) => !value)}
    >
      <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <g stroke="currentColor" strokeWidth="5">
          <ellipse
            cx="60"
            cy="60"
            rx="54"
            ry="24"
            transform="rotate(-42 60 60)"
          />
          <ellipse
            cx="60"
            cy="60"
            rx="54"
            ry="24"
            transform="rotate(42 60 60)"
          />
        </g>
        <circle cx="60" cy="60" r="9" fill="var(--color-ink)" />
        <g transform="rotate(-42 60 60)">
          <circle
            ref={planet}
            cx="114"
            cy="60"
            r="9"
            fill="var(--color-apricot)"
            stroke="var(--color-ink)"
            strokeWidth="3"
          />
        </g>
      </svg>
    </button>
  );
}
