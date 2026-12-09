import type { NextConfig } from "next";

/**
 * The site is exported as static HTML so it can be hosted on GitHub Pages.
 * GitHub Pages serves project sites from a sub-path (e.g. /eagles-nextjs), so the
 * deploy workflow passes that sub-path in via NEXT_PUBLIC_BASE_PATH.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: {
    // The default image optimizer needs a server; static exports serve images as-is.
    unoptimized: true,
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
