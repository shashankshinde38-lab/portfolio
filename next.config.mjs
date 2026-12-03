import path from "path";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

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
    ];
  },
  async redirects() {
    return [
      {
        // Existing Supabase installations POST their retry jobs to the previous host.
        source: "/:path((?!api/internal/whatsapp-retries$).*)",
        has: [{ type: "host", value: "shashankportfolio-jet\\.vercel\\.app" }],
        destination: "https://shashankshindeportfolio.vercel.app/:path",
        permanent: true,
      },
      {
        source: "/home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/web-developer",
        destination: "/automation-testing",
        permanent: true,
      },
      {
        source: "/app-developer",
        destination: "/mobile-testing",
        permanent: true,
      },
      {
        source: "/ui-ux-designer",
        destination: "/manual-testing",
        permanent: true,
      },
      {
        source: "/graphic-designer",
        destination: "/api-testing",
        permanent: true,
      },
      {
        source: "/photographer",
        destination: "/performance-testing",
        permanent: true,
      },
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
