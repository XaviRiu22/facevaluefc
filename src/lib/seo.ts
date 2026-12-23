import type { Metadata } from "next";
import { localizedPath } from "@/lib/localePath";
import { site } from "@/lib/site";
import type { Locale } from "@/lib/types";

export const ogImage = {
  url: "https://facevaluefc.com/og-image-v2.png",
  width: 1200,
  height: 630,
  alt: "FaceValueFC — Built by fans who hate touts. Official European football tickets at face value.",
} as const;

export function canonicalUrl(path = "/"): string {
  if (!path || path === "/") return `${site.url}/`;
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return `${site.url}${withSlash.endsWith("/") ? withSlash : `${withSlash}/`}`;
}

export function localizedUrl(path: string, locale: Locale): string {
  return canonicalUrl(localizedPath(path, locale));
}

/** Every language version of a page, for hreflang tags and the sitemap. */
export function languageUrls(path: string): Record<string, string> {
  return { en: localizedUrl(path, "en"), es: localizedUrl(path, "es"), "x-default": localizedUrl(path, "en") };
}

/** Full page metadata. The title is used as is, without the site-name suffix, so it fits in search results. */
export function pageMetadata({
  path,
  title,
  description,
  type = "website",
  locale = "en",
}: {
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  locale?: Locale;
}): Metadata {
  const url = localizedUrl(path, locale);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageUrls(path) },
    openGraph: {
      type,
      siteName: site.name,
      locale: locale === "es" ? "es_ES" : "en_GB",
      url,
      title,
      description,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}

export function clampMetaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const slice = clean.slice(0, max + 1);
  const breakAt = Math.max(
    slice.lastIndexOf(" "),
    slice.lastIndexOf(","),
    slice.lastIndexOf(";"),
    slice.lastIndexOf(":"),
    slice.lastIndexOf("—"),
    slice.lastIndexOf("-"),
  );
  const cut = (breakAt >= 90 ? slice.slice(0, breakAt) : clean.slice(0, max)).replace(/[.,;:!?—–-]+$/u, "").trim();
  return cut.length <= max ? cut : cut.slice(0, max).replace(/\s+\S*$/, "").trim();
}

export function parsePriceRange(value: string): { lowPrice: number; highPrice: number } {
  const amounts = [...value.matchAll(/(\d+(?:[.,]\d+)?)/g)].map((match) => Number(match[1].replace(",", ".")));
  if (amounts.length === 0) return { lowPrice: 0, highPrice: 0 };
  return { lowPrice: Math.min(...amounts), highPrice: Math.max(...amounts) };
}

export function parseEurRange(value: string): { lowPrice: number; highPrice: number } {
  return parsePriceRange(value);
}

export function clubMetaDescription(club: {
  name: string;
  stadium: string;
  city: string;
}, locale: Locale = "en"): string {
  return clampMetaDescription(
    locale === "es" ? `Cómo comprar entradas oficiales de ${club.name} en ${club.stadium}: precios, fechas de venta, normas para socios, control de identidad y próximos partidos.` :
    `How to buy official ${club.name} tickets at ${club.stadium}: prices, sale dates, membership rules, ID checks and upcoming home games.`,
  );
}
