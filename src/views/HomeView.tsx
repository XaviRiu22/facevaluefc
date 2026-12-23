import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { clubs } from "@/lib/clubs";
import { media, upcomingFixtures } from "@/lib/media";
import { canonicalUrl, localizedUrl, ogImage, pageMetadata } from "@/lib/seo";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "FaceValueFC — Official Football Tickets & Face-Value Prices",
  es: "FaceValueFC — Entradas de fútbol oficiales a precio de taquilla",
};
const description: Localized = {
  en: "FaceValueFC lists official football ticket face-value prices, club box-office links, membership rules, and authorised hospitality for 29 European clubs.",
  es: "Precios oficiales de entradas de fútbol, enlaces a la taquilla de cada club, normas para socios y hospitalidad autorizada en 29 clubes europeos.",
};

export function homeMetadata(locale: Locale): Metadata {
  return pageMetadata({ path: "/", title: title[locale], description: description[locale], locale });
}

export function HomeView({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FaceValueFC",
    alternateName: "FaceValue FC",
    url: "https://facevaluefc.com",
    logo: "https://facevaluefc.com/icon-512.png",
    email: "hello@facevaluefc.com",
    description: description[locale],
    sameAs: ["https://x.com/facevaluefc", "https://www.reddit.com/user/FaceValueFC/"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FaceValueFC",
    alternateName: "FaceValue FC",
    url: "https://facevaluefc.com",
    description: description[locale],
    inLanguage: locale,
    publisher: { "@type": "Organization", name: "FaceValueFC", url: canonicalUrl("/") },
    image: ogImage.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${localizedUrl("/clubs/", locale)}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: es ? "¿Qué es FaceValueFC?" : "What is FaceValueFC?",
        acceptedAnswer: {
          "@type": "Answer",
          text: es
            ? "FaceValueFC es una guía independiente de entradas oficiales de fútbol y precios de taquilla. No es EA Sports FC, FIFA ni Ultimate Team."
            : "FaceValueFC is an independent guide to official football tickets and face-value prices. It is not EA Sports FC, FIFA, or Ultimate Team.",
        },
      },
      {
        "@type": "Question",
        name: es ? "¿Qué partidos hay mientras viajo por Europa?" : "Which football matches are on while I travel in Europe?",
        acceptedAnswer: {
          "@type": "Answer",
          text: es
            ? `FaceValueFC recoge ${upcomingFixtures.length} partidos en casa verificados del ${media.date_window.from} al ${media.date_window.to} en ${clubs.length} grandes clubes europeos.`
            : `FaceValueFC lists ${upcomingFixtures.length} verified home fixtures from ${media.date_window.from} to ${media.date_window.to} across ${clubs.length} top European clubs.`,
        },
      },
      {
        "@type": "Question",
        name: es ? "¿FaceValueFC vende entradas?" : "Does FaceValueFC sell tickets?",
        acceptedAnswer: {
          "@type": "Answer",
          text: es
            ? "No. FaceValueFC es una guía independiente que solo enlaza a portales oficiales de los clubes y colaboradores autorizados."
            : "No. FaceValueFC is an independent guide linking only to official club portals and authorized partners.",
        },
      },
    ],
  };
  return (
    <>
      <JsonLd data={[organization, website, faq]} />
      <HomePage />
    </>
  );
}
