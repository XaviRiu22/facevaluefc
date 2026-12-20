import type { Metadata } from "next";
import { ClubsPage } from "@/components/ClubsPage";
import { JsonLd } from "@/components/JsonLd";
import { clubs } from "@/lib/clubs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Clubs and stadiums",
  description: "Stadium photos, crests, and tourist ticket difficulty for Europe’s top 25 clubs.",
  alternates: { canonical: "/clubs" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "FaceValueFC Top 25 European clubs",
          numberOfItems: clubs.length,
          itemListElement: clubs.map((club, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${site.url}/clubs/${club.id}`,
            name: club.name,
          })),
        }}
      />
      <ClubsPage />
    </>
  );
}
