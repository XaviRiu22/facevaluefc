import { cityLabel, getClub } from "@/lib/clubs";
import { isUpcomingFixture } from "@/lib/freshness";
import { fixtureDate, type Fixture, type FixtureFilters } from "@/lib/media";
import { accessStatus } from "@/lib/verdict";

const oddsRank = { easy: 0, moderate: 1, hard: 2, very_hard: 3 } as const;

/** An unconfirmed match can land on any day of its league weekend, Friday to Monday. */
export function possibleDays(fixture: Fixture): { first: string; last: string } {
  const day = fixtureDate(fixture);
  if (!fixture.time_tbc) return { first: day, last: day };
  const shift = (days: number) => {
    const date = new Date(`${day}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() + days);
    return date.toISOString().slice(0, 10);
  };
  const weekday = new Date(`${day}T12:00:00Z`).getUTCDay();
  if (weekday === 0) return { first: shift(-2), last: shift(1) };
  if (weekday === 6) return { first: shift(-1), last: shift(2) };
  return { first: shift(-1), last: shift(1) };
}

export function filterFixtures(fixtures: Fixture[], filters: FixtureFilters, nowMs = Date.now()): Fixture[] {
  const q = filters.query.trim().toLowerCase();
  const rows = fixtures.filter((fixture) => {
    if (!isUpcomingFixture(fixture, nowMs)) return false;
    const { first, last } = possibleDays(fixture);
    if (filters.from && last < filters.from) return false;
    if (filters.to && first > filters.to) return false;
    if (filters.city !== "all" && fixture.city !== filters.city) return false;
    if (filters.competition !== "all" && fixture.competition !== filters.competition) return false;
    const club = getClub(fixture.home_club_id);
    if (filters.league !== "all" && club?.league !== filters.league) return false;
    if (filters.country !== "all" && club?.country !== filters.country) return false;
    if (q) {
      const hay = [
        fixture.home_team,
        fixture.away_team,
        fixture.city,
        cityLabel(fixture.city, "es"),
        fixture.stadium,
        fixture.competition,
        fixture.home_club_id,
        club?.league ?? "",
        club?.country ?? "",
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.access !== "all") {
      if (!club) return false;
      if (accessStatus(club, fixture) !== filters.access) return false;
    }
    if (filters.bestOdds === "best") {
      if (!club) return false;
      const level = club.tourist_odds[fixture.match_tier].level;
      if (level !== "easy" && level !== "moderate") return false;
    }
    return true;
  });

  if (filters.bestOdds === "best") {
    return [...rows].sort((a, b) => {
      const clubA = getClub(a.home_club_id);
      const clubB = getClub(b.home_club_id);
      const oddsA = clubA ? oddsRank[clubA.tourist_odds[a.match_tier].level] : 9;
      const oddsB = clubB ? oddsRank[clubB.tourist_odds[b.match_tier].level] : 9;
      if (oddsA !== oddsB) return oddsA - oddsB;
      return a.date_iso.localeCompare(b.date_iso);
    });
  }

  return rows;
}
