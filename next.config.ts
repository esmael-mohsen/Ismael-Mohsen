import type { NextConfig } from "next";

/**
 * Project-site deployment on GitHub Pages:
 *   https://esmael-mohsen.github.io/Ismael-Mohsen/
 *
 * When GITHUB_PAGES=true (set by the deploy workflow) the app is served from
 * the /Ismael-Mohsen subpath. Next auto-prefixes <Link> navigations and the
 * _next/ bundle with basePath/assetPrefix, but raw <img src="/..."> and
 * <a href="/..."> to files in /public are NOT prefixed — those go through the
 * asset() helper in src/lib/asset.ts, which reads NEXT_PUBLIC_BASE_PATH below.
 */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/Ismael-Mohsen" : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  env: {
    // Inlined into the client bundle so asset() can prefix public files.
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
