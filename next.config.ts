import type { NextConfig } from "next";
import { SHOW_CASES } from "./src/lib/flags";

const RETIRED_PATHS = [
  "/publishing",
  "/games-co-publishing",
  "/services/:slug*",
  "/game-launch-blueprint",
  "/paid-growth",
  "/creative-content-pipeline",
  "/influencer-activation-for-games",
  "/no-wishlists-on-steam",
  "/reddit-launch-support",
  "/redditlaunch-support",
  "/pr-starter-pack",
  "/influencer-micro-campaign",
  "/tiktok-package-20-videos",
  "/paid-ads-setup",
  "/gameplay-trailer",
];

const CASE_PATHS = ["/our-cases", "/studios-cases/:slug*", "/studios/:slug*"];

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.co",
      },
      {
        protocol: "https",
        hostname: "cdn.prod.website-files.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Retired agency and publishing pages. The revenue-share offer on the home page replaced them.
      { source: "/form", destination: "/en/pitch", permanent: true },
      { source: "/:locale(en|es|it|fr|de|zh)/form", destination: "/:locale/pitch", permanent: true },
      ...RETIRED_PATHS.flatMap((path) => [
        { source: path, destination: "/en", permanent: true },
        { source: `/:locale(en|es|it|fr|de|zh)${path}`, destination: "/:locale", permanent: true },
      ]),
      // Temporary on purpose: the case pages may come back, see src/lib/flags.ts.
      ...(SHOW_CASES ? [] : CASE_PATHS).flatMap((path) => [
        { source: path, destination: "/en", permanent: false },
        { source: `/:locale(en|es|it|fr|de|zh)${path}`, destination: "/:locale", permanent: false },
      ]),
      {
        source: "/wishlist-calculator",
        destination: "/steam-wishlist-calculator",
        permanent: true,
      },
    ];
  },
  reactCompiler: true,
};

export default nextConfig;
