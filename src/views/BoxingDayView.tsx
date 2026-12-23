import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { BoxingDayGuidePage } from "@/components/BoxingDayGuidePage";
import { boxingDayGuide, boxingDayGuidePath, boxingDayGuideTitle } from "@/lib/boxingDayGuide";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "Boxing Day Football Tickets 2026: What Is on Sale",
  es: "Entradas Boxing Day 2026: qué partidos siguen a la venta",
};
const description: Localized = {
  en: "Which matches from 26 to 30 December 2026 are on general sale, members only or sold out, with official prices, club links and Boxing Day trains.",
  es: "Qué partidos del 26 al 30 de diciembre de 2026 están en venta general, solo para socios o agotados, con precios oficiales, enlaces y trenes.",
};

export function boxingDayMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: boxingDayGuidePath,
    title: title[locale],
    description: description[locale],
    type: "article",
    locale,
  });
}

export function BoxingDayView({ locale }: { locale: Locale }) {
  const url = localizedUrl(boxingDayGuidePath, locale);
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: site.name, item: localizedUrl("/", locale) },
              { "@type": "ListItem", position: 2, name: boxingDayGuideTitle[locale], item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: boxingDayGuideTitle[locale],
            description: description[locale],
            url,
            mainEntityOfPage: url,
            inLanguage: locale,
            image: `${site.url}/stadiums/west-ham-1280.webp`,
            datePublished: boxingDayGuide.checked,
            dateModified: boxingDayGuide.checked,
            author: { "@type": "Organization", name: site.name, url: localizedUrl("/about/", locale) },
            publisher: { "@type": "Organization", name: site.name, url: localizedUrl("/", locale) },
            citation: [
              ...new Set([...boxingDayGuide.matches, ...boxingDayGuide.travel].map((item) => item.source_url)),
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: boxingDayGuide.faq.map((item) => ({
              "@type": "Question",
              name: item.question[locale],
              acceptedAnswer: { "@type": "Answer", text: item.answer[locale] },
            })),
          },
        ]}
      />
      <BoxingDayGuidePage />
    </>
  );
}
