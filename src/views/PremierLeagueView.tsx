import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PremierLeagueGuidePage } from "@/components/PremierLeagueGuidePage";
import { premierLeagueGuide, premierLeagueGuidePath, premierLeagueGuideTitle } from "@/lib/premierLeagueGuide";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "Premier League Tickets Without a Membership (2026/27)",
  es: "Entradas Premier League sin ser socio (2026/27)",
};
const description: Localized = {
  en: "Which Premier League clubs sell tickets without a membership in 2026/27, what each membership costs, and the official page behind every rule.",
  es: "Qué clubes de la Premier League venden entradas sin ser socio en 2026/27, cuánto cuesta cada membresía y la página oficial de cada norma.",
};

export function premierLeagueMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: premierLeagueGuidePath,
    title: title[locale],
    description: description[locale],
    type: "article",
    locale,
  });
}

export function PremierLeagueView({ locale }: { locale: Locale }) {
  const url = localizedUrl(premierLeagueGuidePath, locale);
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: localizedUrl("/", locale) },
              { "@type": "ListItem", position: 2, name: premierLeagueGuideTitle[locale], item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: premierLeagueGuideTitle[locale],
            description: description[locale],
            url,
            mainEntityOfPage: url,
            inLanguage: locale,
            image: `${site.url}/stadiums/aston-villa-1280.webp`,
            datePublished: premierLeagueGuide.checked,
            dateModified: premierLeagueGuide.checked,
            author: { "@type": "Organization", name: site.name, url: localizedUrl("/about/", locale) },
            publisher: { "@type": "Organization", name: site.name, url: localizedUrl("/", locale) },
            citation: premierLeagueGuide.clubs.map((club) => club.source_url),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: premierLeagueGuide.faq.map((item) => ({
              "@type": "Question",
              name: item.question[locale],
              acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
            })),
          },
        ]}
      />
      <PremierLeagueGuidePage />
    </>
  );
}
