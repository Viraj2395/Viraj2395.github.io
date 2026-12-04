import type { NextConfig } from "next";

// Static export so the site can be hosted on GitHub Pages.
// The repo is named Viraj2395.github.io (a user site served from the root),
// so no basePath is needed. If you ever move it to a project repo such as
// "portfolio", set basePath: "/portfolio".
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
