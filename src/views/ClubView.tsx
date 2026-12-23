import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClubGuide } from "@/components/ClubGuide";
import { JsonLd } from "@/components/JsonLd";
import { clubs, clubsDataset, getClub } from "@/lib/clubs";
import { clubFaqJsonLd } from "@/lib/clubFaq";
import { sportsEventJsonLd } from "@/lib/eventSchema";
import { t } from "@/lib/i18n";
import { fixturesForClub } from "@/lib/media";
import { clubMetaDescription, localizedUrl, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

export function clubParams() {
  return clubs.map((club) => ({ slug: club.id }));
}

export function clubMetadata(slug: string, locale: Locale): Metadata {
  const club = getClub(slug);
  if (!club) return { title: t(locale).notFoundTitle };
  return pageMetadata({
    path: `/clubs/${club.id}/`,
    title:
      locale === "es"
        ? `Entradas ${club.name} ${clubsDataset.season}: cómo comprar y precios`
        : `${club.name} Tickets ${clubsDataset.season}: How to Buy at Face Value`,
    description: clubMetaDescription(club, locale),
    locale,
  });
}

export function ClubView({ slug, locale }: { slug: string; locale: Locale }) {
  const es = locale === "es";
  const club = getClub(slug);
  if (!club) notFound();
  const upcoming = fixturesForClub(club.id);
  const clubUrl = localizedUrl(`/clubs/${club.id}/`, locale);
  const fixtureAnswer =
    upcoming.length > 0
      ? upcoming
          .slice(0, 6)
          .map((fixture) =>
            es
              ? `${fixture.home_team} - ${fixture.away_team}, ${fixture.date_iso.slice(0, 10)}${fixture.time_tbc ? " (día y hora por confirmar)" : ""}`
              : `${fixture.home_team} vs ${fixture.away_team} on ${fixture.date_iso.slice(0, 10)}${fixture.time_tbc ? " (day and time to be confirmed)" : ""}`,
          )
          .join("; ")
      : es
        ? `No hay más partidos en casa verificados de ${club.name} en este periodo.`
        : `No remaining verified home fixtures are listed for ${club.name} in the current window.`;
  const faq = clubFaqJsonLd(club, locale);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "FaceValueFC", item: localizedUrl("/", locale) },
              { "@type": "ListItem", position: 2, name: t(locale).navClubs, item: localizedUrl("/clubs/", locale) },
              { "@type": "ListItem", position: 3, name: club.name, item: clubUrl },
            ],
          },
          {
            ...faq,
            mainEntity: [
              ...faq.mainEntity,
              {
                "@type": "Question",
                name: es
                  ? `¿Qué partidos en casa tiene próximamente ${club.name}?`
                  : `Which ${club.name} home fixtures are coming up?`,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: fixtureAnswer,
                },
              },
            ],
          },
          ...upcoming.map((fixture) => sportsEventJsonLd(fixture, club, { locale })),
        ]}
      />
      <main id="content">
        <ClubGuide club={club} />
      </main>
    </>
  );
}
