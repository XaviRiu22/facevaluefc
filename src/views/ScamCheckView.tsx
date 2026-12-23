import type { Metadata } from "next";
import { ScamCheckPage } from "@/components/ScamCheckPage";
import { JsonLd } from "@/components/JsonLd";
import { t } from "@/lib/i18n";
import { scamFaq } from "@/lib/scamFaq";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "Is This Football Ticket Site Legit? Free Scam Check",
  es: "¿Es fiable esta web de entradas de fútbol? Compruébalo",
};
const description: Localized = {
  en: "Paste a ticket website or describe the seller. See at once if it is an official club site, an authorised partner or a high-risk reseller.",
  es: "Pega la web o describe al vendedor. Verás al momento si es la web oficial del club, un colaborador autorizado o reventa de alto riesgo.",
};

export function scamCheckMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: "/scam-check/",
    title: title[locale],
    description: description[locale],
    locale,
  });
}

export function ScamCheckView({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "FaceValueFC", item: localizedUrl("/", locale) },
              { "@type": "ListItem", position: 2, name: t(locale).navScam, item: localizedUrl("/scam-check/", locale) },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: scamFaq.map((item) => ({
              "@type": "Question",
              name: item.question[locale],
              acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
            })),
          },
        ]}
      />
      <ScamCheckPage />
    </>
  );
}
