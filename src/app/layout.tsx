import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar, Footer } from "@/components/Navbar";
import { SITE_CONFIG } from "@/lib/siteConfig";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  alternates: {
    canonical: "/",
  },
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
    icon: "/icon.svg",
  },
  manifest: "/manifest.webmanifest",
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
  const gtmId = SITE_CONFIG.gtmId.trim();
  const gaId = SITE_CONFIG.gaMeasurementId.trim();
  const adsId = SITE_CONFIG.googleAdsId.trim();
  const primaryGtagId = gaId || adsId;
  const gcCode = SITE_CONFIG.goatCounterCode.trim();

  return (
    <html lang="en">
      <head>
        {/* Structured Data for Google Rich Results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "name": SITE_CONFIG.name,
                  "url": SITE_CONFIG.domain,
                  "description": SITE_CONFIG.tagline,
                  "contactPoint": {
                    "@type": "ContactPoint",
                    "email": SITE_CONFIG.contactEmail,
                    "contactType": "customer support",
                    "areaServed": "IN",
                  },
                },
                {
                  "@type": "WebApplication",
                  "name": SITE_CONFIG.name,
                  "url": SITE_CONFIG.domain,
                  "description":
                    "Free online Indian paperwork, tax, PDF, and exam photo utilities.",
                  "applicationCategory": "UtilitiesApplication",
                  "operatingSystem": "All",
                  "offers": {
                    "@type": "Offer",
                    "price": "0",
                    "priceCurrency": "INR",
                  },
                },
              ],
            }),
          }}
        />
        {/* Google AdSense Auto-Script directly in <head> for instant AdSense crawler verification */}
        {pubId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${pubId}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body className={`${inter.className} min-h-screen flex flex-col`}>

        {/* Google Tag Manager / Google Tag (from GA4/Ads setup) */}
        {gtmId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
            />
            <Script id="gtm-gtag-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());`}
            </Script>
          </>
        )}

        {/* Google Analytics 4 & Google Ads (activates when gaMeasurementId or googleAdsId is set in siteConfig.ts) */}
        {primaryGtagId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                window.gtag = gtag;
                gtag('js', new Date());
                ${gaId ? `gtag('config', '${gaId}');` : ""}
                ${adsId ? `gtag('config', '${adsId}');` : ""}`}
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
