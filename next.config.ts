import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server in .next/standalone, only for the Docker image (it sets this variable).
  // aaPanel and other plain-Node setups run `next start` instead.
  output: process.env.NEXT_STANDALONE === "1" ? "standalone" : undefined,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Room for a project save with a cover and several gallery images (3 MB each).
    serverActions: { bodySizeLimit: "25mb" },
  },
  // Addresses from the previous site (now under /v2). /blog/<slug> is unchanged.
  // Browsers carry #hashes over, so /projects#slug still lands on that project.
  async redirects() {
    return [
      { source: "/projects", destination: "/", permanent: false },
      { source: "/certificates", destination: "/explore#certificates", permanent: false },
      { source: "/blog", destination: "/explore#blog", permanent: false },
      { source: "/id/blog", destination: "/id/explore#blog", permanent: false },
      { source: "/contact", destination: "/about#contact", permanent: false },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
