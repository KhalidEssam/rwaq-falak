export interface CloudProviderItem {
  id: string;
  name: string;
  role: string;
}

export const cloudPartnersCopy = {
  id: "cloud-partners",
  eyebrow: "Our cloud partners",
  headingPrimary: "Where our",
  headingSecondary: "software runs.",
  description:
    "The platforms we use to deploy, connect and operate Rwaq Meet.",
} as const;

export const cloudProviders: CloudProviderItem[] = [
  {
    id: "aws",
    name: "AWS",
    role: "Background processing",
  },
  {
    id: "vercel",
    name: "Vercel",
    role: "Web hosting and deployments",
  },
  {
    id: "cloudflare",
    name: "Cloudflare",
    role: "Network connectivity",
  },
  {
    id: "supabase",
    name: "Supabase",
    role: "Database and authentication",
  },
  {
    id: "upstash",
    name: "Upstash",
    role: "Redis caching",
  },
];
