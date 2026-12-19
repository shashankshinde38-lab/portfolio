import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import PortfolioAnalytics from "@/web/components/PortfolioAnalytics/PortfolioAnalytics";
import SkipLink from "@/web/components/SkipLink/SkipLink";
import SpecialtyDoorNavigation from "@/web/components/QADoorsFrame/SpecialtyDoorNavigation";
import SmoothScroll from "@/web/components/SmoothScroll/SmoothScroll";
import { analyticsMeasurementId } from "@/web/utils/analytics";
import { authorName, faviconPath, pages, siteLanguage, siteName, siteTitleTemplate, siteUrl } from "@/web/seo/site";
import "./globals.css";
import "@/web/styles/reference-fidelity.css";

const measurementId = analyticsMeasurementId();
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: siteTitleTemplate },
  description: pages["/"].description,
  authors: [{ name: authorName, url: siteUrl }],
  applicationName: siteName,
  icons: {
    icon: [{ url: faviconPath, sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  robots: { index: true, follow: true, "max-image-preview": "large" },
  verification: {
    google: "googlebcc3fd247517937d",
    other: bingVerification ? { "msvalidate.01": bingVerification } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F3F0",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteLanguage} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark-theme',t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches));}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased min-h-screen selection:bg-[#A4552C]/20 selection:text-[#1A1818]">
        <SkipLink />
        <SmoothScroll />
        <SpecialtyDoorNavigation />
        {children}
        {measurementId && (
          <Suspense fallback={null}>
            <PortfolioAnalytics measurementId={measurementId} publicPaths={Object.keys(pages)} />
          </Suspense>
        )}
      </body>
    </html>
  );
}
