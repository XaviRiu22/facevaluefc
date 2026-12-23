import type { Metadata } from "next";
import { ClubsPage } from "@/components/ClubsPage";
import { JsonLd } from "@/components/JsonLd";
import { t } from "@/lib/i18n";
import { clubs } from "@/lib/clubs";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "Football Club Ticket Guides: 29 European Clubs",
  es: "Guías de entradas de 29 clubes de fútbol europeos",
};
const description: Localized = {
  en: "How to buy official tickets at 29 European clubs, from Real Madrid to Arsenal: prices, sale dates, membership rules and how hard it is for visitors.",
  es: "Cómo comprar entradas oficiales en 29 clubes europeos, del Real Madrid al Arsenal: precios, fechas de venta, normas para socios y dificultad para visitantes.",
};

export function clubsMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: "/clubs/",
    title: title[locale],
    description: description[locale],
    locale,
  });
}

export function ClubsView({ locale }: { locale: Locale }) {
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
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: title[locale],
            numberOfItems: clubs.length,
            itemListElement: clubs.map((club, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: localizedUrl(`/clubs/${club.id}/`, locale),
              name: club.name,
            })),
          },
        ]}
      />
      <ClubsPage />
    </>
  );
}
