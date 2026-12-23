import mediaDataset from "@/data/media-and-fixtures.json";
import { buildTimeMs, calendarDateLocal, laterDate, upcomingFixtures as filterUpcoming } from "@/lib/freshness";
import type { Locale } from "@/lib/types";

export type PhotoAttribution = {
  stadium_photo_source: string;
  stadium_photo_author: string;
  stadium_photo_page: string;
  stadium_photo_license: string;
  stadium_photo_license_url?: string;
};

export type ClubMedia = PhotoAttribution & {
  club_id: string;
  name: string;
  stadium: string;
  city: string;
  crest_url: string;
  /** Self-hosted 1280px file; a 640px version sits next to it. */
  stadium_photo_url: string;
};

export type Fixture = {
  id: string;
  home_club_id: string;
  home_team: string;
  home_crest: string;
  away_team: string;
  away_crest: string;
  competition: string;
  date_iso: string;
  city: string;
  stadium: string;
  match_tier: "normal_league" | "big_derby" | "ucl_knockout";
  sold_out?: boolean;
  /** The club site shows sales to members only (including its official exchange). */
  members_only?: boolean;
  /** The league has not fixed the day and time yet; date_iso is a placeholder. */
  time_tbc?: boolean;
  /** Date used in partner tracking references when the match has since moved. */
  adref_date?: string;
  face_value?: string;
};

export type ForumIntent = {
  id: string;
  rank: number;
  query_pattern_en: string;
  query_pattern_es: string;
  observed_in: string[];
  real_user_pain: string;
  recommended_ui_flow: string;
};

export type MediaDataset = {
  schema_version: string;
  generated_at: string;
  season: string;
  date_window: { from: string; to: string };
  hero_media: PhotoAttribution & {
    stadium_photo_url: string;
    width: number;
    height: number;
    caption: string;
  };
  counts: Record<string, number>;
  club_media: Record<string, ClubMedia>;
  fixtures: Fixture[];
  forum_intents: ForumIntent[];
};

export const media = mediaDataset as MediaDataset;
export const fixtures = [...media.fixtures].sort((a, b) => a.date_iso.localeCompare(b.date_iso));
export const clubMedia = media.club_media;
export const forumIntents = media.forum_intents;

export function upcomingFixtureList(nowMs = buildTimeMs()): Fixture[] {
  return filterUpcoming(fixtures, nowMs);
}

export const upcomingFixtures = upcomingFixtureList();
export const fixtureCities = [...new Set(upcomingFixtures.map((fixture) => fixture.city))].sort();
export const fixtureCompetitions = [...new Set(upcomingFixtures.map((fixture) => fixture.competition))].sort();

export function getClubMedia(clubId: string): ClubMedia | undefined {
  return clubMedia[clubId];
}

export function fixturesForClub(clubId: string, nowMs = buildTimeMs()): Fixture[] {
  return upcomingFixtureList(nowMs).filter((fixture) => fixture.home_club_id === clubId);
}

export function nextHomeFixtures(limit = 8, nowMs = buildTimeMs()): Fixture[] {
  const seen = new Set<string>();
  const rows: Fixture[] = [];
  for (const fixture of upcomingFixtureList(nowMs)) {
    if (seen.has(fixture.home_club_id)) continue;
    seen.add(fixture.home_club_id);
    rows.push(fixture);
    if (rows.length >= limit) break;
  }
  return rows;
}

export function getFixture(id: string): Fixture | undefined {
  return fixtures.find((fixture) => fixture.id === id);
}

export function fixtureDate(fixture: Fixture): string {
  return fixture.date_iso.slice(0, 10);
}

export type FixtureFilters = {
  query: string;
  city: string;
  from: string;
  to: string;
  competition: string;
  access: string;
  league: string;
  country: string;
  bestOdds: string;
};

export function emptyFilters(nowMs = buildTimeMs()): FixtureFilters {
  return {
    query: "",
    city: "all",
    from: laterDate(media.date_window.from, calendarDateLocal(nowMs)),
    to: media.date_window.to,
    competition: "all",
    access: "all",
    league: "all",
    country: "all",
    bestOdds: "all",
  };
}

const COUNTRY_TIMEZONES: Record<string, string> = {
  Spain: "Europe/Madrid",
  Italy: "Europe/Rome",
  Germany: "Europe/Berlin",
  France: "Europe/Paris",
  Netherlands: "Europe/Amsterdam",
  England: "Europe/London",
  Scotland: "Europe/London",
  Portugal: "Europe/Lisbon",
};

export function stadiumTimeZone(country?: string): string {
  if (!country) return "UTC";
  return COUNTRY_TIMEZONES[country] ?? "UTC";
}

function localeTag(locale: Locale): string {
  return locale === "es" ? "es-ES" : "en-GB";
}

function timezoneAbbreviation(iso: string, timeZone: string): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    timeZoneName: "short",
    hour: "2-digit",
  }).formatToParts(new Date(iso));
  const raw = parts.find((part) => part.type === "timeZoneName")?.value ?? "";
  if (raw === "GMT" || raw === "UTC" || raw === "GMT+0") return timeZone === "Europe/London" || timeZone === "Europe/Lisbon" ? "GMT" : raw;
  if (raw === "GMT+1" || raw === "UTC+1") {
    if (timeZone === "Europe/London") return "BST";
    return "CET";
  }
  if (raw === "GMT+2" || raw === "UTC+2") return "CEST";
  return raw;
}

type KickOff = Pick<Fixture, "date_iso" | "time_tbc">;

const TIME_TBC: Record<Locale, string> = { en: "Day & time TBC", es: "Día y hora por confirmar" };

export function formatFixtureWhen(fixture: KickOff, locale: Locale, country?: string): string {
  const timeZone = stadiumTimeZone(country);
  const date = new Date(fixture.date_iso);
  if (fixture.time_tbc) {
    const day = new Intl.DateTimeFormat(localeTag(locale), {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone,
    }).format(date);
    return `${locale === "es" ? "Hacia el" : "Around"} ${day} · ${TIME_TBC[locale]}`;
  }
  const when = new Intl.DateTimeFormat(localeTag(locale), {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
    hour12: false,
  }).format(date);
  return `${when} ${timezoneAbbreviation(fixture.date_iso, timeZone)}`;
}

/** Kick-off for compact mobile cards that already show the date. */
export function formatFixtureTime(
  fixture: KickOff,
  locale: Locale,
  country?: string,
  { weekday = false }: { weekday?: boolean } = {},
): string {
  if (fixture.time_tbc) return TIME_TBC[locale];
  const timeZone = stadiumTimeZone(country);
  const time = new Intl.DateTimeFormat(localeTag(locale), {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
    hour12: false,
  }).format(new Date(fixture.date_iso));
  const prefix = weekday ? `${formatFixtureDay(fixture.date_iso, locale, country).weekday} ` : "";
  return `${prefix}${time} ${timezoneAbbreviation(fixture.date_iso, timeZone)}`;
}

export function formatFixtureDay(
  iso: string,
  locale: Locale,
  country?: string,
): { day: string; month: string; weekday: string } {
  const date = new Date(iso);
  const timeZone = stadiumTimeZone(country);
  const fmt = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(localeTag(locale), { ...options, timeZone }).format(date);
  return {
    day: fmt({ day: "2-digit" }),
    month: fmt({ month: "short" }),
    weekday: fmt({ weekday: "short" }),
  };
}
