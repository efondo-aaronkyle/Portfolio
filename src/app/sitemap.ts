import type { MetadataRoute } from "next";

const BASE_URL = "https://kyleefondo.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: "2026-12-06",
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: "2026-12-06",
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/skills`,
      lastModified: "2026-12-06",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/certifications`,
      lastModified: "2026-12-06",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
