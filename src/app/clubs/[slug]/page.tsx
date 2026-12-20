import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClubGuide } from "@/components/ClubGuide";
import { JsonLd } from "@/components/JsonLd";
import { clubs, getClub } from "@/lib/clubs";
import { fixturesForClub } from "@/lib/media";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return clubs.map((club) => ({ slug: club.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) return { title: "Club not found" };
  const title = `${club.name} tickets, fixtures, and matchday guide`;
  const description = `${club.name} at ${club.stadium} in ${club.city}: upcoming home fixtures, face-value odds, membership, ID checks, and the official ticket portal.`;
  return {
    title,
    description,
    alternates: { canonical: `/clubs/${club.id}` },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const club = getClub(slug);
  if (!club) notFound();
  const upcoming = fixturesForClub(club.id);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "FaceValueFC", item: site.url },
              { "@type": "ListItem", position: 2, name: "Clubs", item: `${site.url}/clubs` },
              { "@type": "ListItem", position: 3, name: club.name, item: `${site.url}/clubs/${club.id}` },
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
        ]}
      />
      <main id="content">
        <ClubGuide club={club} />
      </main>
    </>
  );
}
