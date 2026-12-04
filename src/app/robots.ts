import type { MetadataRoute } from "next";
import { profile } from "@/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(profile.siteUrl ? { sitemap: new URL("/sitemap.xml", profile.siteUrl).toString() } : {}),
  };
}
