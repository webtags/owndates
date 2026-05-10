import type { MetadataRoute } from "next";
import { claimedDates } from "@/data/dates";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.SITE_URL || "https://owndates.com";
  const now = new Date();

  const datePages = claimedDates.map((item) => ({
    url: `${siteUrl}/date/${item.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${siteUrl}/claim`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/success`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    ...datePages,
  ];
}