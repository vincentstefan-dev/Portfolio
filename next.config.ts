import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  if (phase !== PHASE_DEVELOPMENT_SERVER) return {};

  return {
    experimental: { proxyTimeout: 120_000 },
    async rewrites() {
      return [
        {
          source: "/api/background_remover",
          destination: "http://127.0.0.1:3002/api/background_remover",
        },
      ];
    },
  };
}
