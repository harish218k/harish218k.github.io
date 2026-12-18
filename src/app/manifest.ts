export const dynamic = "force-static";
import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brandName} - ${siteConfig.tagline}`,
    short_name: siteConfig.brandName,
    start_url: `${siteConfig.basePath}/`,
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#5a48e0",
    icons: [{ src: `${siteConfig.basePath}/icon.svg`, sizes: "any", type: "image/svg+xml" }],
  };
}
