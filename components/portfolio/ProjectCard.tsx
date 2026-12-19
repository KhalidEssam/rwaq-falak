"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Play, Square } from "lucide-react";
import type { Asset } from "@/lib/cms/model";
import styles from "./Portfolio.module.css";

type CardProps = {
  title: string;
  role: string;
  summary: string;
  cover?: Asset;
  demo?: string;
  href: string;
  first: boolean;
  featured?: boolean;
  preview: boolean;
};

export function ProjectCard({
  title,
  role,
  summary,
  cover,
  demo,
  href,
  first,
  featured,
  preview,
}: CardProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const query = preview ? "?preview=1" : "";

  const start = useCallback(
    (manual = false) => {
      const player = video.current;
      if (!player || !demo || failed || !player.paused) return;
      if (
        !manual &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      if (!player.hasAttribute("src"))
        player.src = "/media/demo/" + demo + query;
      player.muted = true;
      void player.play().catch(() => setPlaying(false));
    },
    [demo, failed, query],
  );

  function stop() {
    const player = video.current;
    if (!player) return;
    player.pause();
    if (player.currentTime) player.currentTime = 0;
    setPlaying(false);
  }

  useEffect(() => {
    if (!demo) return;
    if (
      video.current?.closest("article")?.matches(":hover") &&
      window.matchMedia("(hover: hover)").matches
    )
      start();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onHide = () => {
      if (document.hidden) stop();
    };
    preference.addEventListener("change", stop);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      preference.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [demo, start]);

  return (
    <article
      className={styles.card}
      data-featured={featured || undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") start();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") stop();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) stop();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") stop();
      }}
    >
      <div className={styles.heading}>
        <div>
          <p>
            {featured && (
              <strong className={styles.featureLabel}>Featured</strong>
            )}
            {role}
          </p>
          <h2 dir="auto">{title}</h2>
        </div>
        <span className={styles.arrow}>
          <ArrowUpRight aria-hidden="true" />
        </span>
      </div>
      {cover && (
        <div className={styles.cover}>
          <Image
            src={"/media/" + cover.id + query}
            alt={cover.alt}
            width={1480}
            height={900}
            unoptimized
            loading={first ? "eager" : "lazy"}
          />
          {demo && !failed && (
            <video
              ref={video}
              muted
              playsInline
              preload="none"
              aria-hidden="true"
              data-playing={playing}
              onPlaying={() => setPlaying(true)}
              onEnded={stop}
              onError={() => {
                setFailed(true);
                setPlaying(false);
              }}
            />
          )}
        </div>
      )}
      <div className={styles.description}>
        <p dir="auto">{summary}</p>
        <div className={styles.actions}>
          <a
            href={href}
            aria-label={`View ${title} case study`}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) start();
            }}
          >
            View case study <ArrowRight size={19} aria-hidden="true" />
          </a>
          {demo && cover && !failed && (
            <button
              type="button"
              aria-label={playing ? "Stop demo" : "Play 10-second demo"}
              onClick={() => (playing ? stop() : start(true))}
            >
              {playing ? (
                <Square size={13} fill="currentColor" />
              ) : (
                <Play size={15} fill="currentColor" />
              )}
              {playing ? "Stop" : "0:10"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
