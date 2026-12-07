/**
 * Next.js settings.
 * - cacheComponents / partialPrefetching: Next 16 defaults, written out so they are visible.
 * - turbopack rule: runs Tailwind CSS 4 on every .css file.
 * - next-intl plugin: connects src/i18n/request.ts.
 */
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
