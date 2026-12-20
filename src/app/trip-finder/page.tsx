import type { Metadata } from "next";
import { TripFinderPage } from "@/components/TripFinderPage";
import { JsonLd } from "@/components/JsonLd";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Trip Finder",
  description: "Search matches by city and travel dates, then check the legal face-value ticket route.",
  alternates: { canonical: canonicalUrl("/trip-finder/") },
};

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
