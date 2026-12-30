import type { NextConfig } from "next";
import { networkInterfaces } from "node:os";

const lan = process.env.NODE_ENV === "development" && !process.env.VERCEL
  ? Object.values(networkInterfaces()).flat().find(entry =>
    entry?.family === "IPv4" && !entry.internal && /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(entry.address))
  : undefined;

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", ...(lan ? [lan.address] : [])],
  env: { NEXT_PUBLIC_DEV_LAN: lan?.address ?? "" },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "globals.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
