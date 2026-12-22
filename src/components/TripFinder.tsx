"use client";

import { FormEvent } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { cityLabel, clubs, countryLabel, leagues } from "@/lib/clubs";
import { upcomingFixtureList, type FixtureFilters } from "@/lib/media";
import { useUpcomingNow } from "@/lib/useUpcomingNow";

export function TripFinder({
  filters,
  onChange,
  onSubmit,
  compact = false,
}: {
  filters: FixtureFilters;
  onChange: (next: FixtureFilters) => void;
  onSubmit?: () => void;
  compact?: boolean;
}) {
  const { locale, copy } = useLanguage();
  const nowMs = useUpcomingNow();
  const liveFixtures = upcomingFixtureList(nowMs);
  const fixtureCities = [...new Set(liveFixtures.map((fixture) => fixture.city))].sort();
  const fixtureCompetitions = [...new Set(liveFixtures.map((fixture) => fixture.competition))].sort();
  const fixtureClubIds = new Set(liveFixtures.map((fixture) => fixture.home_club_id));
  const fixtureLeagues = leagues.filter((league) =>
    clubs.some((club) => club.league === league && fixtureClubIds.has(club.id)),
  );
  const fixtureCountries = [...new Set(clubs.filter((club) => fixtureClubIds.has(club.id)).map((club) => club.country))].sort();

  function update<K extends keyof FixtureFilters>(key: K, value: FixtureFilters[K]) {
    onChange({ ...filters, [key]: value });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit?.();
  }

  return (
    <form className={compact ? "trip-finder is-compact" : "trip-finder"} onSubmit={handleSubmit}>
      <label>
        <span>{copy.searchLabel}</span>
        <input
          value={filters.query}
          onChange={(event) => update("query", event.target.value)}
          placeholder={copy.searchPlaceholder}
        />
      </label>
      <label>
        <span>{copy.cityLabel}</span>
        <select value={filters.city} onChange={(event) => update("city", event.target.value)}>
          <option value="all">{copy.filterAll}</option>
          {fixtureCities.map((city) => (
            <option key={city} value={city}>
              {cityLabel(city, locale)}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{copy.leagueLabel}</span>
        <select value={filters.league} onChange={(event) => update("league", event.target.value)}>
          <option value="all">{copy.filterAll}</option>
          {fixtureLeagues.map((league) => (
            <option key={league} value={league}>
              {league}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{copy.countryLabel}</span>
        <select value={filters.country} onChange={(event) => update("country", event.target.value)}>
          <option value="all">{copy.filterAll}</option>
          {fixtureCountries.map((country) => (
            <option key={country} value={country}>
              {countryLabel(country, locale)}
            </option>
          ))}
        </select>
      </label>
      <label className="date-field">
        <span>{copy.fromLabel}</span>
        <input type="date" value={filters.from} onChange={(event) => update("from", event.target.value)} />
      </label>
      <label className="date-field">
        <span>{copy.toLabel}</span>
        <input type="date" value={filters.to} onChange={(event) => update("to", event.target.value)} />
      </label>
      <label>
        <span>{copy.competitionLabel}</span>
        <select value={filters.competition} onChange={(event) => update("competition", event.target.value)}>
          <option value="all">{copy.filterAll}</option>
          {fixtureCompetitions.map((competition) => (
            <option key={competition} value={competition}>
              {competition}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>{copy.accessLabel}</span>
        <select value={filters.access} onChange={(event) => update("access", event.target.value)}>
          <option value="all">{copy.filterAll}</option>
          <option value="face_value">{copy.accessFace}</option>
          <option value="member_window">{copy.accessMember}</option>
          <option value="hospitality">{copy.accessHospitality}</option>
        </select>
      </label>
      <label>
        <span>{copy.bestOddsLabel}</span>
        <select value={filters.bestOdds} onChange={(event) => update("bestOdds", event.target.value)}>
          <option value="all">{copy.bestOddsAll}</option>
          <option value="best">{copy.bestOddsBest}</option>
        </select>
      </label>
      <button type="submit" className="lime-btn">
        {copy.findMatches}
      </button>
    </form>
  );
}
