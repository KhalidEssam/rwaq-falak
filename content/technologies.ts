export interface TechnologyItem {
  id: string;
  name: string;
}

export const technologySectionCopy = {
  eyebrow: "Our tech stack",
  regionLabel: "Our tech stack",
  previousLabel: "Previous tools",
  nextLabel: "Next tools",
} as const;

export const technologies: TechnologyItem[] = [
  { id: "nextjs", name: "Next.js" },
  { id: "react", name: "React" },
  { id: "typescript", name: "TypeScript" },
  { id: "react-native", name: "React Native" },
  { id: "expo", name: "Expo" },
  { id: "postgresql", name: "PostgreSQL" },
  { id: "tailwind-css", name: "Tailwind CSS" },
  { id: "maplibre", name: "MapLibre" },
  { id: "sentry", name: "Sentry" },
];
