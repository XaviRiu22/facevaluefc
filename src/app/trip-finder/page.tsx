import { TripFinderPage } from "@/components/TripFinderPage";
import { JsonLd } from "@/components/JsonLd";
import { upcomingFixtures } from "@/lib/media";
import { canonicalUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/trip-finder/",
  title: "Football Trip Finder: Matches by City and Travel Dates",
  description: `Search ${upcomingFixtures.length} real European football fixtures by travel dates, city, league and chance of general sale, then see the official ticket route.`,
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "FaceValueFC", item: canonicalUrl("/") },
            { "@type": "ListItem", position: 2, name: "Trip Finder", item: canonicalUrl("/trip-finder/") },
          ],
        }}
      />
      <TripFinderPage />
    </>
  );
}
