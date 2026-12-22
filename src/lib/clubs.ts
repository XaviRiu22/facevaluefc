import dataset from "@/data/clubs.json";
import type { Club, ClubsDataset, Locale, MatchTier, OddsLevel } from "@/lib/types";

export const clubsDataset = dataset as ClubsDataset;
export const clubs: Club[] = clubsDataset.clubs;
export const clubIds = new Set(clubs.map((club) => club.id));

export function getClub(id: string): Club | undefined {
  return clubs.find((club) => club.id === id);
}

export const leagues = [...new Set(clubs.map((club) => club.league))];
export const countries = [...new Set(clubs.map((club) => club.country))];

export const oddsRank: Record<OddsLevel, number> = {
  easy: 0,
  moderate: 1,
  hard: 2,
  very_hard: 3,
};

export function typicalOdds(club: Club): OddsLevel {
  return club.tourist_odds.normal_league.level;
}

export function priceForTier(club: Club, tier: MatchTier): string {
  return club.face_value_range[rangeKeyForTier(club, tier)] ?? club.face_value_range.big_match;
}

function rangeKeyForTier(club: Club, tier: MatchTier): keyof Club["face_value_range"] {
  if (tier === "normal_league") return "normal_match";
  return tier === "ucl_knockout" && club.face_value_range.european_match ? "european_match" : "big_match";
}

export function isPriceVerified(club: Club, tier: MatchTier = "normal_league"): boolean {
  return club.verified_prices?.includes(rangeKeyForTier(club, tier)) ?? false;
}

export function officialPriceRange(club: Club): { normal: string; big: string } {
  return {
    normal: club.face_value_range.normal_match,
    big: club.face_value_range.big_match,
  };
}

export function priceCurrency(club: Club): "GBP" | "EUR" {
  return club.country === "England" || club.country === "Scotland" ? "GBP" : "EUR";
}

export function formatPriceRange(range: string, locale: Locale): string {
  if (locale !== "es") return range;
  return range
    .replace(/€\s?(\d+(?:[.,]\d+)?)\s*[–-]\s*€\s?(\d+(?:[.,]\d+)?)/g, "$1 € – $2 €")
    .replace(/€\s?(\d+(?:[.,]\d+)?)/g, "$1 €")
    .replace(/£\s?(\d+(?:[.,]\d+)?)\s*[–-]\s*£\s?(\d+(?:[.,]\d+)?)/g, "$1 £ – $2 £")
    .replace(/£\s?(\d+(?:[.,]\d+)?)/g, "$1 £");
}

export function formatEurRange(range: string, locale: Locale): string {
  return formatPriceRange(range, locale);
}

export function membershipCost(club: Club, locale: Locale): string | null {
  const cost = club.membership_required.annual_cost_approx;
  if (!cost) return null;
  return cost[locale];
}

export type MembershipChip = "no" | "optional" | "yes_ballot";

export function membershipChip(club: Club): MembershipChip {
  if (club.membership_required.required) return "yes_ballot";
  if (club.membership_required.annual_cost_approx) return "optional";
  return "no";
}

const saleDropShort: Record<string, { en: string; es: string }> = {
  "real-madrid": { en: "Varies: 6 days to 3 weeks", es: "Varía: 6 días a 3 sem." },
  "fc-barcelona": { en: "Several weeks ahead", es: "Varias semanas antes" },
  "atletico-madrid": { en: "3–6 weeks ahead", es: "3–6 sem. antes" },
  "sevilla-fc": { en: "League games on sale now", es: "Liga ya a la venta" },
  "real-betis": { en: "1–3 weeks before", es: "1–3 sem. antes" },
  "athletic-club": { en: "1–2 weeks before", es: "1–2 sem. antes" },
  "valencia-cf": { en: "In blocks, months ahead", es: "Por bloques, meses antes" },
  "real-sociedad": { en: "2–3 weeks before", es: "2–3 sem. antes" },
  arsenal: { en: "Member ballot ~6 wks", es: "Sorteo socios ~6 sem." },
  liverpool: { en: "Member ballots only", es: "Solo sorteos de socios" },
  "manchester-city": { en: "July member sale", es: "Venta socios en julio" },
  "manchester-united": { en: "2–4 weeks, members", es: "2–4 sem., socios" },
  chelsea: { en: "4–6 weeks, members", es: "4–6 sem., socios" },
  "tottenham-hotspur": { en: "5–12 weeks, members", es: "5–12 sem., socios" },
  "newcastle-united": { en: "Member ballot 4–5 wks", es: "Sorteo socios 4–5 sem." },
  "aston-villa": { en: "3–4 weeks, members", es: "3–4 sem., socios" },
  "ac-milan": { en: "6–7 weeks before", es: "6–7 sem. antes" },
  "inter-milan": { en: "2–4 weeks before", es: "2–4 sem. antes" },
  juventus: { en: "2–4 weeks before", es: "2–4 sem. antes" },
  "as-roma": { en: "3–6 weeks before", es: "3–6 sem. antes" },
  napoli: { en: "Shortly before, cards first", es: "Poco antes; tarjeta primero" },
  "bayern-munich": { en: "Ballot months ahead", es: "Sorteo meses antes" },
  "borussia-dortmund": { en: "4–6 weeks before", es: "4–6 sem. antes" },
  psg: { en: "3–6 weeks ahead", es: "3–6 sem. antes" },
  ajax: { en: "Summer & winter waves", es: "Oleadas verano/invierno" },
  "leeds-united": { en: "3–4 weeks, members", es: "3–4 sem., socios" },
  celtic: { en: "4+ weeks, public sale", es: "4+ sem., venta pública" },
  rangers: { en: "Members first, then ~2 wks", es: "Socios primero, luego ~2 sem." },
  "west-ham": { en: "7–8 weeks before", es: "7–8 sem. antes" },
};

export function saleDropSummary(club: Club, locale: Locale): string {
  return saleDropShort[club.id]?.[locale] ?? club.general_sale_window[locale];
}

export function searchClubs(query: string): Club[] {
  const q = query.trim().toLowerCase();
  if (!q) return clubs;
  return clubs.filter((club) =>
    [club.name, club.city, club.stadium, club.league, club.country, club.id]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
}

export function formatCapacity(capacity: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "es" ? "es-ES" : "en-GB").format(capacity);
}

export function formatVerifiedDate(iso: string, locale: Locale): string {
  const date = new Date(`${iso}T00:00:00Z`);
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

const countryEs: Record<string, string> = {
  Spain: "España",
  England: "Inglaterra",
  Italy: "Italia",
  Germany: "Alemania",
  France: "Francia",
  Netherlands: "Países Bajos",
  Scotland: "Escocia",
  Portugal: "Portugal",
};

export function countryLabel(country: string, locale: Locale): string {
  return locale === "es" ? (countryEs[country] ?? country) : country;
}

const cityEs: Record<string, string> = {
  Seville: "Sevilla",
  London: "Londres",
  Milan: "Milán",
  Turin: "Turín",
  Rome: "Roma",
  Naples: "Nápoles",
  Munich: "Múnich",
  Paris: "París",
  "Newcastle upon Tyne": "Newcastle",
  Glasgow: "Glasgow",
  Leeds: "Leeds",
};

export function cityLabel(city: string, locale: Locale): string {
  return locale === "es" ? (cityEs[city] ?? city) : city;
}
