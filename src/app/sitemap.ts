import type { MetadataRoute } from "next";
import { profile } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!profile.siteUrl) return [];
  return [{
    url: new URL("/", profile.siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  }];
}
