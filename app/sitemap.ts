
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://shaurya-visuals.vercel.app";

  const pages = [
    "",
    "/order",
    "/track",
    "/services/reels-shorts",
    "/services/youtube",
    "/services/wedding-events",
    "/services/promotional",
    "/services/business-branding",
    "/services/creative-editing",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.7,
  }));
}
