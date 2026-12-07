import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    { url: `${siteUrl}/producten`, priority: 0.9 },
    { url: `${siteUrl}/over-ons`, priority: 0.6 },
    { url: `${siteUrl}/contact`, priority: 0.6 },
  ];
}
