import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// YAHAN AAPKI IMAGE KO IMPORT KIYA HAI
import faviconImg from "./favicon.png";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono-",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.earth-developer.com"),

  title: {
    default:
      "EARTH DEVELOPERS | WEB DEVELOPMENT COMPANY IN KARACHI PAKISTAN",
    template: "%s | EARTH DEVELOPERS",
  },

  description:
    "Earth Developers is a professional web development company in Karachi, Pakistan. We build business websites, e-commerce stores, web applications, real estate portals, rent a car software and custom digital solutions.",

  keywords: [
    "Earth Developers",
    "Web Development Company Karachi",
    "Website Development Pakistan",
    "Software House Karachi",
    "Web Development Agency",
    "Next.js Development",
    "React Development",
    "Custom Website Development",
    "E-Commerce Website Development",
    "Real Estate Portal Development",
    "Property Listing Portal",
    "Rent A Car Software",
    "Business Website Development",
    "SEO Friendly Websites",
    "Digital Agency Pakistan",
    "Software Development Company",
    "Website Design Karachi",
    "Web Application Development",
  ],

  authors: [
    {
      name: "Earth Developers",
      url: "https://www.earth-developer.com",
    },
  ],

  creator: "Earth Developers",
  publisher: "Earth Developers",

  alternates: {
    canonical: "https://www.earth-developer.com",
  },

  // IMPORTED IMAGE KO ICONS ME PASS KAR DIYA HAI
  icons: {
    icon: faviconImg.src,
    shortcut: faviconImg.src,
    apple: faviconImg.src,
  },

  openGraph: {
    title:
      "EARTH DEVELOPERS | WEB DEVELOPMENT COMPANY IN KARACHI PAKISTAN",
    description:
      "Professional web development agency specializing in websites, web applications, e-commerce stores, real estate portals and custom software solutions.",

    url: "https://www.earth-developer.com",
    siteName: "EARTH DEVELOPERS",
    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/oge-ed.png",
        width: 1200,
        height: 630,
        alt: "EARTH DEVELOPERS",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "EARTH DEVELOPERS",
    description:
      "PROFESSIONAL WEB DEVELOPMENT COMPANY IN KARACHI PAKISTAN",
    images: ["/oge-ed.png"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  category: "Technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Earth Developers",
    url: "https://www.earth-developer.com",
    logo: "https://www.earth-developer.com/loge-ed.png",
    email: "earthdev.10@gmail.com",
    telephone: "+923132099816",

    address: {
      "@type": "PostalAddress",
      streetAddress: "Bukhari Commercial, DHA Phase 6",
      addressLocality: "Karachi",
      addressRegion: "Sindh",
      postalCode: "75500",
      addressCountry: "PK",
    },

    sameAs: [],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema),
          }}
        />

        {children}
      </body>
    </html>
  );
}