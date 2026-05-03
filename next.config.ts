import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow pdf-parse and other Node.js modules in API routes
  serverExternalPackages: ["pdf-parse"],
};

export default nextConfig;
