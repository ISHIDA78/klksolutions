import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.CF_RECETTE === "1" ? { output: "export", images: { unoptimized: true } } : {}),
};

export default nextConfig;
