export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const slash = siteConfig.isStatic ? "/" : "";
  return [
    { url: `${siteConfig.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/privacy-policy${slash}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteConfig.url}/terms-and-conditions${slash}`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
