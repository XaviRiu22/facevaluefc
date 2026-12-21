import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClubGuide } from "@/components/ClubGuide";
import { JsonLd } from "@/components/JsonLd";
import { clubs, getClub, priceCurrency } from "@/lib/clubs";
import { fixturesForClub } from "@/lib/media";
import { canonicalUrl, clubMetaDescription, ogImage, parsePriceRange } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clubs.map((club) => ({ slug: club.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) return { title: "Club not found" };
  const title = `${club.name} tickets, fixtures, and matchday guide`;
  const description = clubMetaDescription(club);
  const url = canonicalUrl(`/clubs/${club.id}/`);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "FaceValueFC",
      url,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) notFound();
  const upcoming = fixturesForClub(club.id);
  const clubUrl = canonicalUrl(`/clubs/${club.id}/`);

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
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: `Can a tourist buy face-value tickets for ${club.name}?`,
                acceptedAnswer: { "@type": "Answer", text: club.tourist_odds.normal_league.reason.en },
              },
              {
                "@type": "Question",
                name: `When does ${club.name} general sale open?`,
                acceptedAnswer: { "@type": "Answer", text: club.general_sale_window.en },
              },
              {
                "@type": "Question",
                name: `Which ${club.name} home fixtures are coming up?`,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: upcoming
                    .slice(0, 6)
                    .map((fixture) => `${fixture.home_team} vs ${fixture.away_team} on ${fixture.date_iso.slice(0, 10)}`)
                    .join("; "),
                },
              },
            ],
          },
          ...upcoming.map((fixture) => {
            const range = parsePriceRange(
              fixture.match_tier === "normal_league"
                ? club.face_value_range.normal_match
                : club.face_value_range.big_match,
            );
            return {
              "@context": "https://schema.org",
              "@type": "SportsEvent",
              name: `${fixture.home_team} vs ${fixture.away_team}`,
              startDate: fixture.date_iso,
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              eventStatus: "https://schema.org/EventScheduled",
              sport: "Soccer",
              url: clubUrl,
              location: {
                "@type": "StadiumOrArena",
                name: fixture.stadium,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: fixture.city,
                  addressCountry: club.country,
                },
              },
              homeTeam: { "@type": "SportsTeam", name: fixture.home_team },
              awayTeam: { "@type": "SportsTeam", name: fixture.away_team },
              offers: {
                "@type": "Offer",
                url: club.official_ticket_url,
                priceCurrency: priceCurrency(club),
                lowPrice: range.lowPrice,
                highPrice: range.highPrice,
                availability: "https://schema.org/InStock",
              },
            };
          }),
        ]}
      />
      <main id="content">
        <ClubGuide club={club} />
      </main>
    </>
  );
}
