"use client";

import { useEffect, useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import styles from "./YoutaBouquet.module.css";

// The outer petals catch the light. The darker folds meet at the stem.
const pigments = [
  ["#eee4ff", "#9d7ae8", "#48249c"],
  ["#fff4da", "#f7ad83", "#ce5865"],
  ["#fff", "#eee8ff", "#a397cc"],
  ["#e2ceff", "#775bdd", "#291769"],
];
const stems = [
  // x, y, bloom radius, inclination, pigment
  [218, 91, 47, -26, 2],
  [326, 103, 79, 10, 0],
  [437, 168, 53, 32, 1],
  [148, 205, 50, -30, 0],
  [230, 212, 75, -14, 1],
  [368, 217, 69, 22, 3],
  [300, 268, 41, 6, 2],
] as const;

function FlowerParts() {
  return (
    <defs>
      {pigments.map(([light, mid, dark], i) => (
        <linearGradient key={i} id={`petal-${i}`} x1="0" y1="0" x2=".25" y2="1">
          <stop stopColor={light} />
          <stop offset=".42" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
      ))}
      <path id="petal" d="M0 2C-9-16-42-66-20-88L-4-100Q-1-95 5-99C46-82 17-23 0 2Z" />
      <g id="floret">
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30}) scale(1 ${i % 2 ? 0.94 : 1})`}>
            <use href="#petal" />
            <path d="M0 0Q-3-50-4-100Q-27-69 0 0" fill="white" opacity=".19" />
            <path d="M0 0Q20-50 16-88Q40-68 0 0" fill="#301846" opacity=".1" />
          </g>
        ))}
      </g>
      <g id="bloom">
        <use href="#floret" />
        <use href="#floret" transform="rotate(15) scale(.73)" />
        <use href="#floret" transform="rotate(30) scale(.49)" />
        <circle r="22" fill="#482646" />
        {Array.from({ length: 30 }, (_, i) => (
          <circle key={i} transform={`rotate(${i * 137.5})`}
            cy={Math.sqrt(i * 18)} r={i < 12 ? 3 : 4}
            fill={i % 3 ? "#ffc37c" : "#fff1ad"} />
        ))}
      </g>
      <g id="leaf">
        <path d="M0 0Q-32-26 0-81Q32-22 0 0" fill="#453779" />
        <path d="M0 0Q-32-26 0-81Z" fill="#978bd0" />
      </g>
      <g id="sprig">
        <path d="M0 0Q-8-93 0-170" fill="none" stroke="#584684" strokeWidth="2.5" />
        {[0, 1, 2, 3, 4].map(i => (
          <g key={i} transform={`translate(-3 ${-33 * i}) scale(${1 - i * .12})`}>
            <use href="#leaf" transform="rotate(-44)" />
            <use href="#leaf" transform="rotate(44) scale(.85)" />
          </g>
        ))}
        <use href="#leaf" transform="translate(0 -148) scale(.58)" />
      </g>
      <linearGradient id="vase-glass">
        <stop stopColor="#aaa0d9" />
        <stop offset=".26" stopColor="#f5f2ff" />
        <stop offset=".56" stopColor="#dfd5fc" />
        <stop offset=".94" stopColor="#9683c4" />
        <stop offset="1" stopColor="#e6ddff" />
      </linearGradient>
      <path id="vase" d="M247 320 Q250 346 232 367 C196 407 222 454 261 475 Q300 483 339 475 C378 454 404 407 368 367 Q350 346 353 320Z" />
      <clipPath id="ribs"><use href="#vase" /></clipPath>
    </defs>
  );
}

function Arrangement({ seed }: { seed: number }) {
  return (
    <>
      <g className={styles.sprigs}>
        {[-62, -37, -16, 23, 42, 69].map((angle, i) => (
          <use href="#sprig" key={angle} transform={`translate(300 331) rotate(${angle + seed % 9}) scale(${i % 3 ? 1.45 : 1.21})`} />
        ))}
      </g>
      {stems.map(([x, y, radius, tilt, color], i) => {
        const cx = x + Math.round(18 * Math.sin(seed * (i + 2)));
        const cy = y + Math.round(15 * Math.sin(seed * (i + 3)));
        const turn = tilt + (seed * (i + 5)) % 24;
        const shade = (color + seed + (i % 3) * (seed % 2)) % pigments.length;
        return (
          <g key={i}>
            <path className={styles.stem} d={`M${cx} ${cy} Q${cx} ${cy + 70} 300 343`}
              fill="none" stroke="#473675" strokeWidth="4" />
            <g transform={`translate(${cx} ${cy}) rotate(${turn}) scale(${radius / 100} ${radius / 115})`}>
              <use className={styles.flower} href="#bloom"
                fill={`url(#petal-${shade})`} style={{ animationDelay: `${130 + 95 * i}ms` }} />
            </g>
          </g>
        );
      })}
    </>
  );
}

export function YoutaBouquet() {
  const [seed, setSeed] = useState(0);
  const figure = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = figure.current;
    if (!element || !window.IntersectionObserver) return;
    // Keep the server-rendered illustration visible for deep links and without JS.
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.dataset.bloom = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        element.dataset.bloom = "growing";
        observer.disconnect();
      }
    }, { threshold: 0.28 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[36rem] text-center" ref={figure}>
      <svg viewBox="0 0 600 510" data-bloom={seed ? "growing" : undefined}
        role="img" aria-label="Seven layered flowers in a fluted lilac vase, encircled by the Rwaq Falak orbit">
        <FlowerParts />
        <circle cx="300" cy="244" r="208" fill="#f6f3ff" />
        <ellipse cx="300" cy="479" rx="119" ry="9" fill="#eee9fb" />
        <g transform="rotate(-18 300 253)">
          <ellipse cx="300" cy="253" rx="284" ry="91" fill="none" stroke="#b2a4d8" strokeWidth="1.4" />
          <circle cx="540" cy="204" r="7" fill="#5943b2" />
        </g>
        <ellipse cx="300" cy="320" rx="53" ry="9" fill="#8675b5" />
        <Arrangement key={seed} seed={seed} />
        <use href="#vase" fill="url(#vase-glass)" />
        <g clipPath="url(#ribs)">
          {Array.from({ length: 13 }, (_, i) => (
            <path key={i} transform={`translate(300 0) scale(${(i - 6) / 6} 1)`}
              d="M50 325 C49 361 80 377 77 410 Q72 453 34 480"
              fill="none" stroke="#fff" strokeOpacity=".59" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          ))}
        </g>
        <path d="M247 320Q300 338 353 320" stroke="#fcfbff" strokeWidth="4" fill="none" />
        <g transform="rotate(-18 300 253)">
          <path d="M16 253a284 91 0 0 0 568 0" fill="none" stroke="#8675bf" strokeWidth="1.5" />
          <circle cx="110" cy="320.6" r="10" fill="#5943b2" />
        </g>
      </svg>
      <figcaption>
        <button type="button" onClick={() => setSeed(n => n + 1)} className={styles.shuffle}>
          <Shuffle size={17} aria-hidden /> New bouquet
        </button>
        <span className="sr-only" role="status">{seed ? `Bouquet ${seed + 1} generated` : ""}</span>
      </figcaption>
    </figure>
  );
}
