import type { NextConfig } from "next";

// User site (danieljsheu.github.io): served from the domain root, so no basePath.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
