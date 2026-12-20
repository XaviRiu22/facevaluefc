"use client";

import { FormEvent } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { cityLabel } from "@/lib/clubs";
import { fixtureCities, fixtureCompetitions, type FixtureFilters } from "@/lib/media";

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
        <span>{copy.fromLabel}</span>
        <input type="date" value={filters.from} onChange={(event) => update("from", event.target.value)} />
      </label>
      <label>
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
      <button type="submit" className="lime-btn">
        {copy.findMatches}
      </button>
    </form>
  );
}
