import type { MetadataRoute } from "next";
import { clubs, clubsDataset } from "@/lib/clubs";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${clubsDataset.last_verified}T00:00:00Z`);
  return [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/fixtures`, lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: `${site.url}/clubs`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/trip-finder`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site.url}/scam-check`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...clubs.map((club) => ({
      url: `${site.url}/clubs/${club.id}`,
      lastModified: new Date(`${club.last_verified}T00:00:00Z`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
