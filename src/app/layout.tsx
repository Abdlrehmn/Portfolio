/* eslint-disable @next/next/no-page-custom-font -- The App Router root layout shares this stylesheet across routes. */
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { profile } from "@/data";
import "./globals.css";

export const metadata: Metadata = {
  ...(profile.siteUrl ? { metadataBase: new URL(profile.siteUrl) } : {}),
  title: `${profile.name} — ${profile.title}`,
  description: "Abdul Rehman Khan is an AI Engineer and Full-Stack Developer from Pakistan, exploring intelligent software and practical AI-powered applications.",
  applicationName: profile.name,
  ...(profile.siteUrl ? { alternates: { canonical: profile.siteUrl } } : {}),
  openGraph: {
    type: "website",
    title: `${profile.name} — ${profile.title}`,
    description: "Exploring the intersection of artificial intelligence and software development.",
    ...(profile.siteUrl ? { images: [{ url: "/social-preview.svg", width: 1200, height: 630, alt: "Abdul Rehman Khan — AI Engineer and Full-Stack Developer" }] } : {}),
  },
  twitter: {
    card: profile.siteUrl ? "summary_large_image" : "summary",
    title: `${profile.name} — ${profile.title}`,
    description: "Exploring the intersection of artificial intelligence and software development.",
    ...(profile.siteUrl ? { images: ["/social-preview.svg"] } : {}),
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#090a0f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />{/* App Router injects this shared font stylesheet for every route. */}<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></head><body>{children}</body></html>;
}
