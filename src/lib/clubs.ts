import dataset from "@/data/clubs.json";
import type { Club, ClubsDataset, Locale, MatchTier, OddsLevel } from "@/lib/types";

export const clubsDataset = dataset as ClubsDataset;
export const clubs: Club[] = clubsDataset.clubs;
export const clubIds = new Set(clubs.map((club) => club.id));

export function getClub(id: string): Club | undefined {
  return clubs.find((club) => club.id === id);
}

export const leagues = [...new Set(clubs.map((club) => club.league))];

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
  return tier === "normal_league"
    ? club.face_value_range_eur.normal_match
    : club.face_value_range_eur.big_match;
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
};

export function countryLabel(country: string, locale: Locale): string {
  return locale === "es" ? (countryEs[country] ?? country) : country;
}
