import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/henry-bot-or-not",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
