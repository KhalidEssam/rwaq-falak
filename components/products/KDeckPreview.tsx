"use client";

import { useState } from "react";
import Image from "next/image";

// Phone illustration and presets adapted from KDeck's web app (components/deck-art.tsx).
// Each preset uses the same hardware, but swaps the keys and their legends.
const icons = {
  mic: "M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0z M5 10v2a7 7 0 0 0 14 0v-2 M12 19v3 M9 22h6",
  camera: "M3 5h11q2 0 2 2v10q0 2-2 2H3q-1 0-1-1V6q0-1 1-1Z M16 10l6-4v12l-6-4",
  play: "M6 3v18l14-9Z",
  layers: "M2 7l10-5 10 5-10 5Z M2 12l10 5 10-5 M2 17l10 5 10-5",
  wave: "M2 10v4 M6 6v12 M10 2v20 M14 7v10 M18 5v14 M22 10v4",
  record:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
  chat: "M3 3h18v13H10l-7 5z M8 8h8 M8 12h4",
  cut: "M9 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M8 8l13 13 M8 16 21 3",
  terminal: "M4 5l7 7-7 7 M13 19h8",
  code: "M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18",
  git: "M6 3v12 M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M21 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M18 9q0 9-9 9",
  send: "M12 15V2 M6 8l6-6 6 6 M3 14v7h18v-7",
  live: "M9 8a5 5 0 0 0 0 8 M15 8a5 5 0 0 1 0 8 M6 4a10 10 0 0 0 0 16 M18 4a10 10 0 0 1 0 16 M12 11v2",
  screen: "M2 4h20v13H2z M12 17v4 M7 21h10",
  mark: "M5 21V3h15l-4 5 4 5H5",
  undo: "M8 4 2 10l6 6 M2 10h12q8 0 8 10",
};

const presets = {
  Streaming: [
    ["live", "Go live"],
    ["mic", "Mic"],
    ["camera", "Camera"],
    ["record", "Record"],
    ["layers", "Scenes"],
    ["chat", "Chat"],
    ["wave", "Mixer"],
    ["play", "Play"],
  ],
  Editing: [
    ["cut", "Split"],
    ["mark", "Marker"],
    ["undo", "Undo"],
    ["play", "Play"],
    ["layers", "Tracks"],
    ["wave", "Audio"],
    ["screen", "Preview"],
    ["send", "Export"],
  ],
  Coding: [
    ["terminal", "Terminal"],
    ["code", "Editor"],
    ["git", "Git"],
    ["play", "Run"],
    ["layers", "Windows"],
    ["chat", "Chat"],
    ["screen", "Browser"],
    ["send", "Deploy"],
  ],
} as const;
type Preset = keyof typeof presets;

const tones = [
  "#faf9ff",
  "#61dbbc",
  "#74bfff",
  "#ff858f",
  "#ac9bff",
  "#ffbc7c",
  "#62d8c5",
  "#f0efff",
];

function DeckArt({ preset }: { preset: Preset }) {
  return (
    <svg
      viewBox="0 0 800 580"
      width="100%"
      height="100%"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="kdeck-machined" x2="1" y2="0.32">
          <stop stopColor="#575666" />
          <stop offset=".05" stopColor="#b5b3c7" />
          <stop offset=".12" stopColor="#42414e" />
          <stop offset=".56" stopColor="#24232e" />
          <stop offset=".9" stopColor="#706e88" />
          <stop offset="1" stopColor="#252433" />
        </linearGradient>
        <linearGradient id="kdeck-bevel" x2=".65" y2="1">
          <stop stopColor="#e8e8f1" />
          <stop offset=".32" stopColor="#64617a" />
          <stop offset=".65" stopColor="#343341" />
          <stop offset="1" stopColor="#9996ae" />
        </linearGradient>
        <linearGradient id="kdeck-cap" x2=".25" y2="1">
          <stop stopColor="#343342" />
          <stop offset="1" stopColor="#1c1d28" />
        </linearGradient>
        <linearGradient id="kdeck-active" x2=".3" y2="1">
          <stop stopColor="#9480ff" />
          <stop offset="1" stopColor="#5e45e0" />
        </linearGradient>
      </defs>
      <g transform="translate(400 285) rotate(-12) skewX(-5) scale(1 .96) translate(-348 -186)">
        <rect
          y="15"
          width="696"
          height="372"
          rx="62"
          fill="url(#kdeck-machined)"
          stroke="#88869d"
        />
        <path d="M76 380v7 M620 380v7" stroke="#17161e" strokeWidth="5" />
        <rect
          x="135"
          y="-5"
          width="85"
          height="10"
          rx="5"
          fill="url(#kdeck-bevel)"
        />
        <rect
          x="234"
          y="-5"
          width="85"
          height="10"
          rx="5"
          fill="url(#kdeck-bevel)"
        />
        <rect
          width="696"
          height="372"
          rx="62"
          fill="#0a0a10"
          stroke="url(#kdeck-bevel)"
          strokeWidth="7"
        />
        <rect
          x="13"
          y="13"
          width="670"
          height="346"
          rx="50"
          fill="#13131c"
          stroke="#23232b"
        />
        <rect x="24" y="143" width="20" height="86" rx="10" fill="#050508" />
        <circle cx="34" cy="157" r="4" fill="#191931" />
        <g
          fontFamily="var(--font-urbanist),sans-serif"
          fill="#faf9ff"
          fontWeight="700"
        >
          <text x="64" y="57" fontSize="23">
            KDeck
          </text>
          <text x="149" y="56" fontSize="16" fill="#bcbacb">
            /　{preset}
          </text>
          <circle cx="545" cy="51" r="5" fill="#61dbbc" />
          <text x="559" y="56" fontSize="16" fill="#cfced9">
            Connected
          </text>
          {presets[preset].map(([icon, label], i) => {
            return (
              <g
                key={label}
                transform={`translate(${61 + (i % 4) * 146} ${78 + Math.floor(i / 4) * 120})`}
              >
                <rect
                  width="134"
                  height="110"
                  rx="18"
                  fill={i ? "#0a0a10" : "#382d89"}
                />

                <rect
                  width="134"
                  height="103"
                  rx="17"
                  fill={i ? "url(#kdeck-cap)" : "url(#kdeck-active)"}
                  stroke={i ? "#484755" : "#b5a5ff"}
                />

                <path
                  d={icons[icon]}
                  transform="translate(47 15) scale(1.7)"
                  fill="none"
                  stroke={tones[i]}
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <text x="67" y="83" fontSize="18" textAnchor="middle">
                  {label}
                </text>
              </g>
            );
          })}
          <rect
            x="276"
            y="334"
            width="144"
            height="5"
            rx="2.5"
            fill="#aaa9b6"
          />
        </g>
      </g>
    </svg>
  );
}

const screens = ["Home", "Live", "Deck"] as const;
type Screen = (typeof screens)[number];
const hints = {
  Home: "Tap to click, hold to drag or scroll with two fingers. Control playback and volume from the same screen.",
  Live: "Tap a window or pinch to zoom. KDeck detects your displays and automatically follows the cursor between monitors.",
};
const toggleClass =
  "min-h-11 cursor-pointer rounded-full px-3 text-sm font-semibold text-brand-body transition-colors hover:bg-brand-lilac aria-pressed:bg-brand-ink aria-pressed:text-brand-white sm:px-5 sm:text-base";

export function KDeckPreview() {
  const [screen, setScreen] = useState<Screen>("Live");
  const [preset, setPreset] = useState<Preset>("Streaming");
  const description = screen === "Deck"
    ? preset + " controls for " + presets[preset].map(([, label]) => label).join(", ")
    : screen === "Live"
      ? "Live screen sharing with the Windows desktop mirrored on Android"
      : "Home trackpad, mouse buttons and playback controls on Android";
  return (
    <figure className="mx-auto w-full max-w-[36rem]">
      <div
        role="img"
        aria-label={`KDeck preview showing ${description}`}
        className="relative aspect-[800/580] rounded-[var(--radius-lg)] bg-[radial-gradient(ellipse_at_center,var(--color-lilac-wash),transparent_69%)]"
      >
        {screen === "Deck" ? (
          <DeckArt preset={preset} />
        ) : (
          <>
            {/* Illustrations from the KDeck web tour in product-art.tsx. */}
            <Image src="/brand/kdeck-monitor.webp" alt="" width={1240} height={880}
              unoptimized className="absolute top-[3%] left-0 w-[84%] drop-shadow-lg" />
            <Image src={screen === "Live" ? "/brand/kdeck-live.webp" : "/brand/kdeck-home.webp"}
              alt="" width={400} height={792} unoptimized
              className="absolute right-[4%] bottom-[2%] w-[30%] rotate-[7deg] drop-shadow-xl" />
          </>
        )}
      </div>
      <figcaption className="mt-5 text-center">
        <div role="group" aria-label="Preview a KDeck screen" className="flex justify-center gap-2">
          {screens.map((name) => (
            <button key={name} type="button" className={toggleClass}
              aria-pressed={screen === name} onClick={() => setScreen(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="mt-3 min-h-16" aria-live="polite">
          {screen === "Deck" ? (
            <div role="group" aria-label="Shortcut presets" className="flex flex-wrap justify-center">
              {(Object.keys(presets) as Preset[]).map((name) => (
                <button key={name} type="button" className={toggleClass}
                  aria-pressed={name === preset} onClick={() => setPreset(name)}>
                  {name}
                </button>
              ))}
            </div>
          ) : (
            <p className="mx-auto max-w-[28rem] text-[0.9375rem] leading-relaxed text-brand-body">
              {hints[screen]}
            </p>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
