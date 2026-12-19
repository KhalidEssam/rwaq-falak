import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  // Keep canonical, robots and social metadata in <head> on dynamic pages too.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/media/*", search: "?preview=1" },
    ],
  },
};

export default nextConfig;
