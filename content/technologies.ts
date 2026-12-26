export interface TechnologyItem {
  id: string;
  name: string;
}

export const technologySectionCopy = {
  eyebrow: "Our tech stack",
  regionLabel: "Our tech stack",
  previousLabel: "Previous tools",
  nextLabel: "Next tools",
  pauseLabel: "Pause automatic scrolling",
  playLabel: "Resume automatic scrolling",
} as const;

export const technologies: TechnologyItem[] = [
  { id: "nextjs", name: "Next.js" },
  { id: "react", name: "React" },
  { id: "typescript", name: "TypeScript" },
  { id: "nestjs", name: "NestJS" },
  { id: "nodejs", name: "Node.js" },
  { id: "tailwind-css", name: "Tailwind CSS" },
  { id: "react-native", name: "React Native" },
  { id: "expo", name: "Expo" },
  { id: "postgresql", name: "PostgreSQL" },
  { id: "redis", name: "Redis" },
  { id: "neon", name: "Neon" },
  { id: "maplibre", name: "MapLibre" },
  { id: "threejs", name: "Three.js" },
  { id: "webgl", name: "WebGL" },
  { id: "zod", name: "Zod" },
  { id: "resend", name: "Resend" },
  { id: "playwright", name: "Playwright" },
  { id: "sentry", name: "Sentry" },
];
