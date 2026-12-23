import type { MetadataRoute } from "next";
import { clubs, clubsDataset } from "@/lib/clubs";
import { boxingDayGuide, boxingDayGuidePath } from "@/lib/boxingDayGuide";
import { londonGuide, londonGuidePath } from "@/lib/londonGuide";
import { premierLeagueGuide, premierLeagueGuidePath } from "@/lib/premierLeagueGuide";
import { canonicalUrl, languageUrls, localizedUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${clubsDataset.last_verified}T00:00:00Z`);
  const pages: MetadataRoute.Sitemap = [
    { url: canonicalUrl("/"), lastModified, changeFrequency: "weekly", priority: 1 },
    { url: canonicalUrl("/fixtures/"), lastModified, changeFrequency: "daily", priority: 0.9 },
    { url: canonicalUrl("/clubs/"), lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: canonicalUrl("/trip-finder/"), lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: canonicalUrl("/scam-check/"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    {
      url: canonicalUrl(londonGuidePath),
      lastModified: new Date(`${londonGuide.checked}T00:00:00Z`),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: canonicalUrl(boxingDayGuidePath),
      lastModified: new Date(`${boxingDayGuide.checked}T00:00:00Z`),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: canonicalUrl(premierLeagueGuidePath),
      lastModified: new Date(`${premierLeagueGuide.checked}T00:00:00Z`),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    { url: canonicalUrl("/about/"), lastModified: new Date(`${premierLeagueGuide.checked}T00:00:00Z`), changeFrequency: "yearly", priority: 0.4 },
    ...clubs.map((club) => ({
      url: canonicalUrl(`/clubs/${club.id}/`),
      lastModified: new Date(`${club.last_verified}T00:00:00Z`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
  return pages.flatMap((page) => {
    const path = new URL(page.url).pathname;
    const alternates = { languages: languageUrls(path) };
    return [
      { ...page, alternates },
      { ...page, url: localizedUrl(path, "es"), alternates },
    ];
  });
}
