// Switched off on December 24, 2026: every address leads to the new site.
// To bring the app back: undo this change, or go to the tag last-working-2026-12-24.
const SITE = "https://metabolicmanna.com";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    typedRoutes: true,
  },
  async redirects() {
    return [
      { source: "/privacy", destination: `${SITE}/privacy`, permanent: false },
      { source: "/terms", destination: `${SITE}/disclaimer`, permanent: false },
      { source: "/meal-move-tracker.pdf", destination: `${SITE}/blog/walking-after-eating`, permanent: false },
      { source: "/:path*", destination: `${SITE}/reset`, permanent: false },
    ];
  },
};

module.exports = nextConfig;
