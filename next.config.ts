import type { NextConfig } from "next";

/**
 * Two deployment modes:
 *  - Server (default): Vercel / any Node host. Enquiries go to /api/enquiry (secure server route).
 *  - Static (NEXT_PUBLIC_STATIC_EXPORT=true): GitHub Pages or any static host.
 *    The API route is excluded and the form posts to Web3Forms instead.
 */
const isStatic = process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // route.api.ts files are only routes in server mode.
  pageExtensions: isStatic ? ["tsx", "ts"] : ["tsx", "ts", "api.ts"],
  ...(isStatic
    ? { output: "export", trailingSlash: true, basePath: basePath || undefined, images: { unoptimized: true } }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
