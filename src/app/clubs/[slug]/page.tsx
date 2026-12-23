import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClubGuide } from "@/components/ClubGuide";
import { JsonLd } from "@/components/JsonLd";
import { clubs, clubsDataset, getClub } from "@/lib/clubs";
import { clubFaqJsonLd } from "@/lib/clubFaq";
import { sportsEventJsonLd } from "@/lib/eventSchema";
import { fixturesForClub } from "@/lib/media";
import { canonicalUrl, clubMetaDescription, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clubs.map((club) => ({ slug: club.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) return { title: "Club not found" };
  return pageMetadata({
    path: `/clubs/${club.id}/`,
    title: `${club.name} Tickets ${clubsDataset.season}: How to Buy at Face Value`,
    description: clubMetaDescription(club),
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) notFound();
  const upcoming = fixturesForClub(club.id);
  const clubUrl = canonicalUrl(`/clubs/${club.id}/`);
  const fixtureAnswer =
    upcoming.length > 0
      ? upcoming
          .slice(0, 6)
          .map((fixture) => `${fixture.home_team} vs ${fixture.away_team} on ${fixture.date_iso.slice(0, 10)}${fixture.time_tbc ? " (day and time to be confirmed)" : ""}`)
          .join("; ")
      : `No remaining verified home fixtures are listed for ${club.name} in the current window.`;
  const faq = clubFaqJsonLd(club);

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
              { "@type": "ListItem", position: 3, name: club.name, item: clubUrl },
            ],
          },
          {
            ...faq,
            mainEntity: [
              ...faq.mainEntity,
              {
                "@type": "Question",
                name: `Which ${club.name} home fixtures are coming up?`,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: fixtureAnswer,
                },
              },
            ],
          },
          ...upcoming.map((fixture) => sportsEventJsonLd(fixture, club)),
        ]}
      />
      <main id="content">
        <ClubGuide club={club} />
      </main>
    </>
  );
}
