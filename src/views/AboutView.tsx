import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { JsonLd } from "@/components/JsonLd";
import { localizedUrl, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Locale, Localized } from "@/lib/types";

const title: Localized = {
  en: "About FaceValueFC: who we are and how we check prices",
  es: "Sobre FaceValueFC: quiénes somos y cómo revisamos precios",
};
const description: Localized = {
  en: "FaceValueFC is an independent football ticket guide. How we check club prices, how we make money, and what we never link to.",
  es: "FaceValueFC es una guía independiente de entradas de fútbol. Cómo comprobamos los precios, cómo ganamos dinero y qué no enlazamos nunca.",
};

export function aboutMetadata(locale: Locale): Metadata {
  return pageMetadata({
    path: "/about/",
    title: title[locale],
    description: description[locale],
    locale,
  });
}

export function AboutView({ locale }: { locale: Locale }) {
  const url = localizedUrl("/about/", locale);
    return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: title[locale],
          inLanguage: locale,
          url,
          about: { "@type": "Organization", name: site.name, url: localizedUrl("/", locale), email: "hello@facevaluefc.com" },
        }}
      />
      <AboutPage />
    </>
  );
}
