import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));
const previousHost = [{ type: "host", value: "shashankportfolio-jet\\.vercel\\.app" }];
const productionOrigin = "https://shashankshindeportfolio.vercel.app";
const blockIndexing = process.env.PORTFOLIO_NOINDEX === "1" ||
  (Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== "production");
const legacyPages = [
  ["/home", "/"],
  ["/web-developer", "/automation-testing"],
  ["/app-developer", "/mobile-testing"],
  ["/ui-ux-designer", "/manual-testing"],
  ["/graphic-designer", "/api-testing"],
  ["/photographer", "/performance-testing"],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  distDir: process.env.PORTFOLIO_DIST_DIR || ".next",
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: projectRoot,
  },
  async headers() {
    return [
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/qa-doors/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      ...(blockIndexing
        ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }]
        : []),
    ];
  },
  async redirects() {
    return [
      ...legacyPages.map(([source, destination]) => ({
        source,
        has: previousHost,
        destination: `${productionOrigin}${destination}`,
        permanent: true,
      })),
      {
        // Existing Supabase installations POST their retry jobs to the previous host.
        source: "/:path((?!api/internal/whatsapp-retries$).*)",
        has: previousHost,
        destination: `${productionOrigin}/:path`,
        permanent: true,
      },
      ...legacyPages.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/contact",
        destination: "/api/enquiries",
      },
    ];
  },
};

export default nextConfig;
