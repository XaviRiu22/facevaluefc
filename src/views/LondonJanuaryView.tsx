import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { LondonGuidePage } from "@/components/LondonGuidePage";
import { londonGuide, londonGuidePath, londonGuideTitle } from "@/lib/londonGuide";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: londonGuideTitle.en,
  es: londonGuideTitle.es,
};
const description: Localized = {
  en: "January 2027 matches in London on general sale, with adult prices and official club links, plus which clubs ask for a membership.",
  es: "Partidos de enero de 2027 en Londres en venta general, con precios de adulto y enlaces oficiales, y qué clubes exigen ser socio.",
};

export function londonJanuaryMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: londonGuidePath,
    title: title[locale],
    description: description[locale],
    type: "article",
    locale,
  });
}

export function LondonJanuaryView({ locale }: { locale: Locale }) {
  const url = localizedUrl(londonGuidePath, locale);
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: localizedUrl("/", locale) },
              { "@type": "ListItem", position: 2, name: londonGuideTitle[locale], item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: londonGuideTitle[locale],
            description: description[locale],
            url,
            mainEntityOfPage: url,
            inLanguage: locale,
            image: `${site.url}/stadiums/west-ham-1280.webp`,
            datePublished: londonGuide.checked,
            dateModified: londonGuide.checked,
            author: { "@type": "Organization", name: site.name, url: localizedUrl("/about/", locale) },
            publisher: { "@type": "Organization", name: site.name, url: localizedUrl("/", locale) },
            citation: [
              ...new Set([...londonGuide.matches, ...londonGuide.member_clubs].map((item) => item.source_url)),
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: londonGuide.faq.map((item) => ({
              "@type": "Question",
              name: item.question[locale],
              acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
            })),
          },
        ]}
      />
      <LondonGuidePage />
    </>
  );
}
