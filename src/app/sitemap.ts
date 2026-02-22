import type { MetadataRoute } from "next";
import { getAllPages } from "@/data/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = getAllPages();

  return [
    {
      url: "https://reformadeoficinas.com",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...pages.map((page) => ({
      url: `https://reformadeoficinas.com/${page.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page.city && page.service ? 0.7 : 0.8,
    })),
  ];
}
