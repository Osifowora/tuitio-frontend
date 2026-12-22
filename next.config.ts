import type { NextConfig } from "next";
import { cacheHeaderRules } from "./lib/cacheStrategy";

// A new build ID per deployment gives every release a fresh URL namespace for
// HTML/RSC payloads, so CDN entries from a previous deploy cannot be reused.
const deploymentId = () =>
  process.env.VERCEL_GIT_COMMIT_SHA?.trim() ||
  process.env.GITHUB_SHA?.trim() ||
  undefined;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  generateBuildId: async () => deploymentId() ?? `build-${Date.now()}`,
  experimental: {
    // Turbopack build cache lives in .next/cache. Enabled by default in
    // Next.js 16.3; set explicitly so CI caching always has something to reuse.
    turbopackFileSystemCacheForBuild: true,
  },
  async headers() {
    return cacheHeaderRules();
  },
};

export default nextConfig;
