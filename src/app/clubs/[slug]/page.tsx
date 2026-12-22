import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClubGuide } from "@/components/ClubGuide";
import { JsonLd } from "@/components/JsonLd";
import { clubs, getClub } from "@/lib/clubs";
import { sportsEventJsonLd } from "@/lib/eventSchema";
import { fixturesForClub } from "@/lib/media";
import { canonicalUrl, clubMetaDescription, ogImage } from "@/lib/seo";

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
  const fixtureAnswer =
    upcoming.length > 0
      ? upcoming
          .slice(0, 6)
          .map((fixture) => `${fixture.home_team} vs ${fixture.away_team} on ${fixture.date_iso.slice(0, 10)}`)
          .join("; ")
      : `No remaining verified home fixtures are listed for ${club.name} in the current window.`;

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
