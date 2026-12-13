import type { MetadataRoute } from "next";
import { trips } from "@/data/travels";
import { getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/beyond-code`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    ...trips.map((t) => ({
      url: `${base}/beyond-code/${t.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
