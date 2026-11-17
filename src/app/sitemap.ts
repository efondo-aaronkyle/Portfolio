import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://aaronkyle.dev",
      lastModified: "2026-11-17",
      changeFrequency: "weekly",
      priority: 1.0,
    },
  ];
}
