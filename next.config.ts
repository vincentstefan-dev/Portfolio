import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

export default function nextConfig(phase: string): NextConfig {
  const base: NextConfig = {
    poweredByHeader: false,
    images: { formats: ["image/avif", "image/webp"] },
    async headers() {
      return [{ source: "/:path*", headers: securityHeaders }];
    },
  };

  if (phase !== PHASE_DEVELOPMENT_SERVER) return base;

  return {
    ...base,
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
