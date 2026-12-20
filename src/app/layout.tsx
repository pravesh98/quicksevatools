import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/siteConfig";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.name} — Free Rent Receipt, PDF, Exam Photo & Social Resizer Tools`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Free, fast online helpers for India: HRA Rent Receipt PDF Generator, PDF Merge & Split, UPSC/SSC/Passport Photo KB Resizer, and Reels/LinkedIn Image Resizer.",
  keywords: [
    "rent receipt generator india",
    "hra calculator",
    "merge pdf online free",
    "upsc photo resizer 20kb to 300kb",
    "ssc photo signature resizer",
    "passport photo size india",
    "instagram reels image resizer",
  ],
  openGraph: {
    type: "website",
    title: `${SITE_CONFIG.name} — Free Everyday Paperwork & Photo Helpers`,
    description:
      "Fast, free helpers for Rent Receipts, HRA, PDFs, Exam Photos, and Social Media resizing.",
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary",
    title: `${SITE_CONFIG.name} — Free Rent Receipt, HRA, PDF & Photo Helpers`,
    description:
      "Fast, free online helpers for India: Rent Receipts, HRA Calculator, PDF Merge/Split/Compress, Exam Photos & Social Sizing.",
  },
  icons: {
    icon: "icon.svg",
  },
  manifest: "manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
  },
  ...(SITE_CONFIG.googleSiteVerification
    ? { verification: { google: SITE_CONFIG.googleSiteVerification } }
    : {}),
  ...(SITE_CONFIG.adsenseClientId
    ? { other: { "google-adsense-account": SITE_CONFIG.adsenseClientId } }
    : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pubId = SITE_CONFIG.adsenseClientId.trim();
  const gaId = SITE_CONFIG.gaMeasurementId.trim();
  const gcCode = SITE_CONFIG.goatCounterCode.trim();

  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {/* Google AdSense Auto-Script (activates when adsenseClientId is set in siteConfig.ts) */}
        {pubId && (
          <Script
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${pubId}`}
            crossOrigin="anonymous"
          />
        )}

        {/* Google Analytics 4 (activates when gaMeasurementId is set in siteConfig.ts) */}
        {gaId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        {/* Optional Zero-Cookie Analytics (GoatCounter) */}
        {gcCode && (
          <Script
            strategy="afterInteractive"
            data-goatcounter={`https://${gcCode}.goatcounter.com/count`}
            src="//gc.zgo.at/count.js"
          />
        )}

        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
