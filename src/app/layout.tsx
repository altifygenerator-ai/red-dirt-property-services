import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { siteData } from "@/data/site";
import LeadTracker from "@/components/LeadTracker";
import { googleTagContainerId } from "@/lib/googleAds";
import "./globals.css";

const siteUrl = siteData.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Red Dirt Property Services LLC | Dirt Work, Property Cleanup & Hauling in Arkansas",
    template: "%s | Red Dirt Property Services LLC",
  },
  description:
    "Licensed and insured Red Dirt Property Services LLC provides mini excavator dirt work, driveway grading and drainage help, property cleanup, stump grinding, small tree work, junk removal, brush hogging, cleanouts, hauling, storm cleanup, light demolition, gutter cleaning, and exterior window cleaning around Amity, Glenwood, Mount Ida, Hot Springs, Arkadelphia, and nearby Arkansas communities.",
  authors: [{ name: "Red Dirt Property Services LLC" }],
  creator: "Red Dirt Property Services LLC",
  publisher: "Red Dirt Property Services LLC",
  applicationName: "Red Dirt Property Services LLC",
  category: "Property Services",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Red Dirt Property Services LLC",
    title:
      "Red Dirt Property Services LLC | Dirt Work, Property Cleanup & Hauling",
    description:
      "Licensed and insured local mini excavator dirt work, driveway help, property cleanup, stump grinding, tree cleanup, hauling, junk removal, brush hogging, cleanouts, storm cleanup, and light demolition around Southwest Arkansas.",
    images: [
      {
        url: "/images/cover.png",
        width: 1200,
        height: 630,
        alt: "Red Dirt Property Services LLC truck and property cleanup work",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Red Dirt Property Services LLC | Dirt Work, Property Cleanup & Hauling",
    description:
      "Licensed and insured local mini excavator dirt work, driveway help, property cleanup, hauling, tree cleanup, stump grinding, junk removal, brush hogging, cleanouts, storm cleanup, and light demolition around Southwest Arkansas.",
    images: ["/images/cover.png"],
  },
  other: {
    "geo.region": "US-AR",
    "geo.placename": "Amity, Glenwood, Hot Springs, Arkansas",
    "geo.position": "34.264;-93.462",
    ICBM: "34.264, -93.462",
    "business:contact_data:locality": "Amity",
    "business:contact_data:region": "Arkansas",
    "business:contact_data:country_name": "United States",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#9f3a2a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl}/#localbusiness`,
    name: "Red Dirt Property Services LLC",
    image: `${siteUrl}/images/logo2.png`,
    logo: `${siteUrl}/images/logo2.png`,
    url: siteUrl,
    telephone: siteData.phone,
    email: siteData.email,
    description:
      "Licensed and insured mini excavator dirt work, driveway grading and drainage help, property cleanup, stump grinding, small tree work, junk removal, brush hogging, cleanouts, hauling, storm cleanup, light demolition, gutter cleaning, and outside window washing serving Amity, Glenwood, Mount Ida, Kirby, Hot Springs, Arkadelphia, and surrounding Arkansas communities.",
    areaServed: [
      "Amity AR",
      "Glenwood AR",
      "Kirby AR",
      "Norman AR",
      "Mount Ida AR",
      "Bonnerdale AR",
      "Bismarck AR",
      "Caddo Valley AR",
      "Arkadelphia AR",
      "Hot Springs AR",
      "Hot Springs Village AR",
      "Lake Hamilton AR",
      "Royal AR",
      "Pearcy AR",
      "Murfreesboro AR",
      "Malvern AR",
      "Mountain Pine AR",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Amity",
      addressRegion: "AR",
      addressCountry: "US",
    },
    priceRange: "$$",
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mini Excavator Work",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Dirt Work",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Driveway Grading and Repair",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Drainage Ditch and Culvert Work",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Junk Removal",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Brush Hogging",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Bush Hogging",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Tree Work",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Stump Grinding",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Property Cleanup",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Cleanouts",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Hauling",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Light Demolition",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Storm Cleanup",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Shed Removal",
        },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Residential Gutter Cleaning" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "Exterior Window Cleaning" },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        {/* Google's current container-based tag, initialized before hydration. */}
        <script id="red-dirt-google-tag" dangerouslySetInnerHTML={{ __html: `
          (function () {
            if (!/^(www\\.)?reddirtpropertyservicesar\\.com$/i.test(location.hostname) || location.pathname.startsWith("/office")) return;
            if (window.__redDirtGoogleTagInitialized) return;
            window.__redDirtGoogleTagInitialized = true;
            window.dataLayer = window.dataLayer || [];
            window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
            window.gtag("js", new Date());
            var script = document.createElement("script");
            script.id = "red-dirt-google-tag-loader";
            script.async = true;
            script.src = "https://www.googletagmanager.com/gtm.js?id=" + ${JSON.stringify(googleTagContainerId)};
            script.dataset.status = "loading";
            script.onload = function () {
              script.dataset.status = "loaded";
              if (new URLSearchParams(location.search).has("ads_debug")) console.info("[Red Dirt Ads] Google tag script loaded.");
            };
            script.onerror = function () {
              script.dataset.status = "error";
              console.warn("[Red Dirt Ads] Google tag script could not load. Check network or tracking protection.");
            };
            document.head.appendChild(script);
          })();
        ` }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {children}
        <LeadTracker business="red_dirt" />
        <Analytics />
      </body>
    </html>
  );
}
