import type { Metadata, Viewport } from "next";
import { Libre_Franklin, Nunito } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Preloader } from "@/components/Preloader";
import { Header } from "@/components/Header";
import { CTABanner } from "@/components/CTABanner";
import { Footer } from "@/components/Footer";
import {
  SITE_NAME,
  SITE_URL,
  jsonLd,
  organizationSchema,
  webSiteSchema,
} from "@/lib/seo";

const libreFranklin = Libre_Franklin({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const DEFAULT_DESCRIPTION =
  "Trust accounting, AML compliance, legal billing, and financial management advisory, built exclusively for law firms.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: `%s - ${SITE_NAME}`,
    default: `${SITE_NAME} - Legal Accounting & Compliance for Law Firms`,
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_CA",
    title: `${SITE_NAME} - Legal Accounting & Compliance for Law Firms`,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} - Legal Accounting & Compliance for Law Firms`,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * `viewport-fit=cover` lets the page paint into the notch/home-indicator
 * area; fixed elements opt back out with env(safe-area-inset-*).
 * `maximumScale` is deliberately left unset so pinch-zoom stays available.
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090914",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-CA"
      className={`${libreFranklin.variable} ${nunito.variable} h-full`}
    >
      <body className="min-h-full flex flex-col font-body">
        {/* Sitewide structured data — the entities every page refers back to. */}
        <script {...jsonLd(organizationSchema())} />
        <script {...jsonLd(webSiteSchema())} />
        <Preloader />
        <SmoothScrollProvider>
          <Header />
          {/*
           * pt-20 clears the fixed header (default py-5 ≈ ~72px).
           * Pages do not need to manage this offset themselves.
           */}
          <main className="flex-1">{children}</main>
          <CTABanner />
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
