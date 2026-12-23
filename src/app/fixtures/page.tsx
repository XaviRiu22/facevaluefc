import { FixturesPage } from "@/components/FixturesPage";
import { JsonLd } from "@/components/JsonLd";
import { getClub } from "@/lib/clubs";
import { sportsEventJsonLd } from "@/lib/eventSchema";
import { media, upcomingFixtures } from "@/lib/media";
import { canonicalUrl, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/fixtures/",
  title: "European Football Fixtures and Official Tickets 2026/27",
  description: "Upcoming home games at 29 top European clubs, with kick-off times, how hard tickets are to get and the official club ticket guide for each match.",
});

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
            numberOfItems: upcomingFixtures.length,
            itemListElement: upcomingFixtures.map((fixture, index) => {
              const club = getClub(fixture.home_club_id);
              return {
                "@type": "ListItem",
                position: index + 1,
                url: canonicalUrl(`/clubs/${fixture.home_club_id}/`),
                name: `${fixture.home_team} vs ${fixture.away_team}`,
                item: sportsEventJsonLd(fixture, club, { includeContext: false }),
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
                  text: `FaceValueFC lists ${upcomingFixtures.length} verified home fixtures from ${media.date_window.from} to ${media.date_window.to}, each linked to the club’s official ticket guide.`,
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
