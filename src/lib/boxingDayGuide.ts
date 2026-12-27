import guideData from "@/data/guide-boxing-day.json";
import type { Locale, Localized } from "@/lib/types";

export type BoxingDayStatus = "general" | "restricted" | "sold_out";

export type BoxingDayMatch = {
  date_iso: string;
  home: string;
  home_crest: string;
  away: string;
  away_crest: string;
  venue: string;
  city: string;
  competition: string;
  /** What the club said on the checked date. "restricted": members or past buyers only. */
  status: BoxingDayStatus;
  price: string | null;
  /** Adult membership price, only when read on the club site. */
  membership_price?: string;
  membership_url?: string;
  club_id?: string;
  note: Localized;
  buy_url: string;
  source_url: string;
};

export type BoxingDayGuide = {
  slug: string;
  checked: string;
  matches: BoxingDayMatch[];
  travel: Array<{ place: Localized; text: Localized; source_url: string }>;
  faq: Array<{ question: Localized; answer: Localized }>;
  resale: { text: Localized; sources: Array<{ label: Localized; url: string }> };
  not_checked: string[];
};

export const boxingDayGuide = guideData as BoxingDayGuide;
export const boxingDayGuidePath = `/guides/${boxingDayGuide.slug}`;
export const boxingDayGuideTitle: Localized = {
  en: "Boxing Day & Festive UK Football Tickets (26–30 Dec 2026): Official Face Value Guide",
  es: "Entradas de fútbol para Boxing Day y Navidad en Reino Unido (26–30 dic 2026): guía de precios oficiales",
};
export const boxingDayGuideEndsMs = Math.max(...boxingDayGuide.matches.map((match) => Date.parse(match.date_iso)));

/** Calendar day in the UK, as YYYY-MM-DD. */
const ukDay = (ms: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(ms);

/** True from the day after the match, UK time. */
export function isPlayed(match: BoxingDayMatch, nowMs: number): boolean {
  return ukDay(Date.parse(match.date_iso)) < ukDay(nowMs);
}

/** "26 December", or "26–29 December" for several days of the same month. Expects date order. */
export function playedDates(matches: BoxingDayMatch[], locale: Locale): string {
  const part = (match: BoxingDayMatch, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", { ...options, timeZone: "Europe/London" }).format(
      new Date(match.date_iso),
    );
  const first = part(matches[0], { day: "numeric" });
  const last = matches[matches.length - 1];
  const end = part(last, { day: "numeric", month: "long" });
  return first === part(last, { day: "numeric" }) ? end : `${first}–${end}`;
}
