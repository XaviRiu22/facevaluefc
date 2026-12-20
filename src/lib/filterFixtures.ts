import { cityLabel, getClub } from "@/lib/clubs";
import { fixtureDate, type Fixture, type FixtureFilters } from "@/lib/media";
import { accessStatus } from "@/lib/verdict";

export function filterFixtures(fixtures: Fixture[], filters: FixtureFilters): Fixture[] {
  const q = filters.query.trim().toLowerCase();
  return fixtures.filter((fixture) => {
    const day = fixtureDate(fixture);
    if (filters.from && day < filters.from) return false;
    if (filters.to && day > filters.to) return false;
    if (filters.city !== "all" && fixture.city !== filters.city) return false;
    if (filters.competition !== "all" && fixture.competition !== filters.competition) return false;
    if (q) {
      const hay = [
        fixture.home_team,
        fixture.away_team,
        fixture.city,
        cityLabel(fixture.city, "es"),
        fixture.stadium,
        fixture.competition,
        fixture.home_club_id,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filters.access !== "all") {
      const club = getClub(fixture.home_club_id);
      if (!club) return false;
      if (accessStatus(club, fixture.match_tier) !== filters.access) return false;
    }
    return true;
  });
}
