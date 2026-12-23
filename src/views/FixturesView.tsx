import type { Metadata } from "next";
import { FixturesPage } from "@/components/FixturesPage";
import { JsonLd } from "@/components/JsonLd";
import { t } from "@/lib/i18n";
import { getClub } from "@/lib/clubs";
import { sportsEventJsonLd } from "@/lib/eventSchema";
import { media, upcomingFixtures } from "@/lib/media";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "European Football Fixtures and Official Tickets 2026/27",
  es: "Partidos de fútbol europeo y entradas oficiales 2026/27",
};
const description: Localized = {
  en: "Upcoming home games at 29 top European clubs, with kick-off times, how hard tickets are to get and the official club ticket guide for each match.",
  es: "Próximos partidos en casa de 29 grandes clubes europeos: horarios, dificultad para conseguir entradas y guía oficial de cada club.",
};

export function fixturesMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: "/fixtures/",
    title: title[locale],
    description: description[locale],
    locale,
  });
}

export function FixturesView({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "FaceValueFC", item: localizedUrl("/", locale) },
              { "@type": "ListItem", position: 2, name: t(locale).navFixtures, item: localizedUrl("/fixtures/", locale) },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: title[locale],
            numberOfItems: upcomingFixtures.length,
            itemListElement: upcomingFixtures.map((fixture, index) => {
              const club = getClub(fixture.home_club_id);
              return {
                "@type": "ListItem",
                position: index + 1,
                url: localizedUrl(`/clubs/${fixture.home_club_id}/`, locale),
                name: `${fixture.home_team} vs ${fixture.away_team}`,
                item: sportsEventJsonLd(fixture, club, { includeContext: false, locale }),
              };
            }),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: locale === "es" ? "¿Qué partidos de fútbol europeo hay próximamente?" : "Which European football fixtures are coming up?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: locale === "es" ? `FaceValueFC recoge ${upcomingFixtures.length} partidos en casa verificados del ${media.date_window.from} al ${media.date_window.to}, cada uno con enlace a la guía oficial de entradas del club.` : `FaceValueFC lists ${upcomingFixtures.length} verified home fixtures from ${media.date_window.from} to ${media.date_window.to}, each linked to the club’s official ticket guide.`,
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
