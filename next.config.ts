import type { NextConfig } from "next";

const longCache = "public, max-age=31536000, immutable";
const weekCache = "public, max-age=604800, stale-while-revalidate=86400";

/**
 * `pnpm export` builds a plain static site in out/ for hosts that only serve files, such as
 * GitHub Pages. Those hosts set their own headers, so the ones below apply only to `next start`
 * and Vercel.
 */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport ? { output: "export" as const } : {}),
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  async headers() {
    if (staticExport) return [];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: longCache }] },
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: weekCache }] },
      { source: "/videos/:path*", headers: [{ key: "Cache-Control", value: weekCache }] },
      { source: "/og/:path*", headers: [{ key: "Cache-Control", value: weekCache }] },
      { source: "/scripts/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=604800" }] },
    ];
  },
};

export default nextConfig;
