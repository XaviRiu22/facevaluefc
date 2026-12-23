import type { Metadata } from "next";
import { TripFinderPage } from "@/components/TripFinderPage";
import { JsonLd } from "@/components/JsonLd";
import { t } from "@/lib/i18n";
import { upcomingFixtures } from "@/lib/media";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "Football Trip Finder: Matches by City and Travel Dates",
  es: "Buscador de partidos de fútbol por ciudad y fechas de viaje",
};
const description: Localized = {
  en: `Search ${upcomingFixtures.length} real European football fixtures by travel dates, city, league and chance of general sale, then see the official ticket route.`,
  es: `Busca entre ${upcomingFixtures.length} partidos reales de fútbol europeo por fechas de viaje, ciudad, liga y opciones de venta general, y mira la vía oficial.`,
};

export function tripFinderMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: "/trip-finder/",
    title: title[locale],
    description: description[locale],
    locale,
  });
}

export function TripFinderView({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "FaceValueFC", item: localizedUrl("/", locale) },
            { "@type": "ListItem", position: 2, name: t(locale).navTrip, item: localizedUrl("/trip-finder/", locale) },
          ],
        }}
      />
      <TripFinderPage />
    </>
  );
}
