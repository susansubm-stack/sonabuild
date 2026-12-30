import type { MetadataRoute } from "next";
import { seoPages, site } from "@/lib/site";

const updatedPages = new Set([
  "kitchen-countertops",
  "bathroom-vanities",
  "courtyard-patio-stone",
  "marble-granite-quartz",
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const previousModified = new Date("2026-11-29");
  const publishDate = new Date("2026-12-30");

  return [
    {
      url: site.url,
      lastModified: publishDate,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...seoPages.map((page) => ({
      url: `${site.url}/${page.slug}`,
      lastModified: updatedPages.has(page.slug)
        ? publishDate
        : previousModified,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
