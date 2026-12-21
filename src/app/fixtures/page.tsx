import type { Metadata } from "next";
import { FixturesPage } from "@/components/FixturesPage";
import { JsonLd } from "@/components/JsonLd";
import { getClub } from "@/lib/clubs";
import { fixtures, media } from "@/lib/media";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Upcoming fixtures",
  description:
    "All verified upcoming home fixtures for Europe’s top 25 clubs, with tourist ticket-access verdicts and official club ticket guides.",
  alternates: { canonical: canonicalUrl("/fixtures/") },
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
              { "@type": "ListItem", position: 2, name: "Fixtures", item: canonicalUrl("/fixtures/") },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Upcoming European home fixtures",
            numberOfItems: fixtures.length,
            itemListElement: fixtures.map((fixture, index) => {
              const club = getClub(fixture.home_club_id);
              return {
                "@type": "ListItem",
                position: index + 1,
                url: canonicalUrl(`/clubs/${fixture.home_club_id}/`),
                name: `${fixture.home_team} vs ${fixture.away_team}`,
                item: {
                  "@type": "SportsEvent",
                  name: `${fixture.home_team} vs ${fixture.away_team}`,
                  startDate: fixture.date_iso,
                  sport: "Soccer",
                  url: canonicalUrl(`/clubs/${fixture.home_club_id}/`),
                  location: {
                    "@type": "StadiumOrArena",
                    name: fixture.stadium,
                    address: {
                      "@type": "PostalAddress",
                      addressLocality: fixture.city,
                      addressCountry: club?.country,
                    },
                  },
                  homeTeam: { "@type": "SportsTeam", name: fixture.home_team },
                  awayTeam: { "@type": "SportsTeam", name: fixture.away_team },
                },
              };
            }),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Which European football fixtures are coming up?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: `FaceValueFC lists ${fixtures.length} verified home fixtures from ${media.date_window.from} to ${media.date_window.to}, each linked to the club’s official ticket guide.`,
                },
              },
            ],
          },
        ]}
      />
      <FixturesPage />
    </>
  );
}
