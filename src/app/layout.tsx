/* eslint-disable @next/next/no-page-custom-font -- The shared stylesheet is loaded once from the root layout. */
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { profile } from "@/data";
import "./globals.css";

const description =
  "Abdul Rehman Khan is an AI Engineer and Full-Stack Developer from Pakistan, exploring intelligent software and practical AI-powered applications.";
const socialPreview = "/social-preview.png";

export const metadata: Metadata = {
  ...(profile.siteUrl ? { metadataBase: new URL(profile.siteUrl) } : {}),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  creator: profile.name,
  robots: { index: true, follow: true },
  ...(profile.siteUrl ? { alternates: { canonical: profile.siteUrl } } : {}),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: `${profile.name} — ${profile.title}`,
    description,
    ...(profile.siteUrl
      ? { url: profile.siteUrl, images: [{ url: socialPreview, width: 1200, height: 630, alt: `${profile.name} — ${profile.title}` }] }
      : {}),
  },
  twitter: {
    card: profile.siteUrl ? "summary_large_image" : "summary",
    title: `${profile.name} — ${profile.title}`,
    description,
    ...(profile.siteUrl ? { images: [socialPreview] } : {}),
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#ebe2cc",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
