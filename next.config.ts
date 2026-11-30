import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.CF_RECETTE === "1" || process.env.CF_STATIC_EXPORT === "1" ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
