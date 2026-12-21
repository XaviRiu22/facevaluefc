import type { Metadata } from "next";
import { Suspense } from "react";
import { ClubsPage } from "@/components/ClubsPage";
import { JsonLd } from "@/components/JsonLd";
import { clubs } from "@/lib/clubs";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Clubs and stadiums",
  description: "Stadium photos, crests, and tourist ticket difficulty for 29 top European clubs.",
  alternates: { canonical: canonicalUrl("/clubs/") },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "FaceValueFC", item: canonicalUrl("/") },
              { "@type": "ListItem", position: 2, name: "Clubs", item: canonicalUrl("/clubs/") },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "FaceValueFC European club ticket guides",
            numberOfItems: clubs.length,
            itemListElement: clubs.map((club, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: canonicalUrl(`/clubs/${club.id}/`),
              name: club.name,
            })),
          },
        ]}
      />
      <Suspense>
        <ClubsPage />
      </Suspense>
    </>
  );
}
