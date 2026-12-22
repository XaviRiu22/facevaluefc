"use client";

import { useEffect, useMemo, useState } from "react";
import { FixtureRow } from "@/components/FixtureRow";
import { FixtureVerdict } from "@/components/FixtureVerdict";
import { MatchdayStrip } from "@/components/MatchdayStrip";
import { TripFinder } from "@/components/TripFinder";
import { useLanguage } from "@/components/LanguageProvider";
import { filterFixtures } from "@/lib/filterFixtures";
import { calendarDateLocal, laterDate } from "@/lib/freshness";
import { emptyFilters, fixtures as allFixtures, media, type Fixture, type FixtureFilters } from "@/lib/media";
import { useUpcomingNow } from "@/lib/useUpcomingNow";

const INITIAL_FIXTURE_COUNT = 24;
const MOBILE_HOME_FIXTURE_COUNT = 6;

function monthHeading(iso: string, locale: "en" | "es") {
  return new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function FixtureExplorer({
  initialFilters,
  filters: controlledFilters,
  onFiltersChange,
  showFinder = true,
  showStrip = true,
  clubId,
  initialShowAll = false,
  placement = "fixture",
}: {
  initialFilters?: Partial<FixtureFilters>;
  filters?: FixtureFilters;
  onFiltersChange?: (next: FixtureFilters) => void;
  showFinder?: boolean;
  showStrip?: boolean;
  clubId?: string;
  initialShowAll?: boolean;
  placement?: "home" | "fixture" | "club" | "trip";
}) {
  const { locale, copy } = useLanguage();
  const nowMs = useUpcomingNow();
  const [internalFilters, setInternalFilters] = useState<FixtureFilters>({
    ...emptyFilters(),
    ...initialFilters,
  });
  const filters = controlledFilters ?? internalFilters;
  const setFilters = onFiltersChange ?? setInternalFilters;
  const scoped = useMemo(
    () => (clubId ? allFixtures.filter((fixture) => fixture.home_club_id === clubId) : allFixtures),
    [clubId],
  );
  const visible = useMemo(() => filterFixtures(scoped, filters, nowMs), [scoped, filters, nowMs]);

  useEffect(() => {
    const minFrom = laterDate(media.date_window.from, calendarDateLocal(nowMs));
    if (filters.from && filters.from < minFrom) {
      setFilters({ ...filters, from: minFrom });
    }
  }, [filters, nowMs, setFilters]);
  const [showAll, setShowAll] = useState(initialShowAll);
  const keepFullHtml = placement === "fixture" || placement === "trip";
  const collapseOnMobile = (placement === "home" || keepFullHtml) && !showAll;
  const listed = keepFullHtml || showAll ? visible : visible.slice(0, INITIAL_FIXTURE_COUNT);
  const [selectedId, setSelectedId] = useState(visible[0]?.id ?? scoped[0]?.id ?? "");
  const selected = visible.find((fixture) => fixture.id === selectedId) ?? visible[0] ?? null;

  useEffect(() => {
    setShowAll(initialShowAll);
  }, [
    filters.query,
    filters.city,
    filters.from,
    filters.to,
    filters.competition,
    filters.access,
    filters.league,
    filters.country,
    filters.bestOdds,
    clubId,
    initialShowAll,
  ]);

  const groups = useMemo(() => {
    const map = new Map<string, Fixture[]>();
    for (const fixture of listed) {
      const key = fixture.date_iso.slice(0, 7);
      const list = map.get(key) ?? [];
      list.push(fixture);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [listed]);

  const mobileExtraIds = useMemo(
    () => new Set(collapseOnMobile ? listed.slice(MOBILE_HOME_FIXTURE_COUNT).map((fixture) => fixture.id) : []),
    [collapseOnMobile, listed],
  );
  const canExpand = !keepFullHtml && visible.length > INITIAL_FIXTURE_COUNT;
  const canExpandOnMobile =
    (placement === "home" || keepFullHtml) && visible.length > MOBILE_HOME_FIXTURE_COUNT;

  function selectFixture(fixture: Fixture) {
    setSelectedId(fixture.id);
    const index = visible.findIndex((item) => item.id === fixture.id);
    if (!showAll && !keepFullHtml && index >= INITIAL_FIXTURE_COUNT) {
      setShowAll(true);
      return;
    }
    if (
      !showAll &&
      keepFullHtml &&
      index >= MOBILE_HOME_FIXTURE_COUNT &&
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 859px)").matches
    ) {
      setShowAll(true);
    }
  }

  return (
    <div className={placement === "home" ? "fixture-explorer is-home" : "fixture-explorer"}>
      {showFinder && !clubId ? (
        <TripFinder
          compact
          filters={filters}
          onChange={setFilters}
          onSubmit={() => {
            document.getElementById("fixture-dashboard")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      ) : null}
      {showStrip && visible.length > 0 ? (
        <MatchdayStrip fixtures={visible.slice(0, 16)} selectedId={selected?.id} onSelect={selectFixture} />
      ) : null}
      <div className="fixture-dashboard" id="fixture-dashboard">
        <section className="fixture-list-panel">
          <div className="panel-head">
            <h2>{clubId ? copy.homeFixtures : copy.upcoming}</h2>
            <p>
              {visible.length} {copy.results}
            </p>
          </div>
          {visible.length === 0 ? <p className="empty-state">{copy.noFixtures}</p> : null}
          <div className="fixture-list">
            {groups.map(([month, rows]) => (
              <div
                key={month}
                className={mobileExtraIds.has(rows[0].id) ? "fixture-month is-mobile-extra" : "fixture-month"}
              >
                <p className="month-label">{monthHeading(rows[0].date_iso, locale)}</p>
                {rows.map((fixture) => (
                  <FixtureRow
                    key={fixture.id}
                    fixture={fixture}
                    selected={selected?.id === fixture.id}
                    onSelect={selectFixture}
                    placement={placement}
                    extra={mobileExtraIds.has(fixture.id)}
                  />
                ))}
              </div>
            ))}
          </div>
          {canExpand || canExpandOnMobile ? (
            <button
              type="button"
              className={canExpand ? "ghost-btn show-all-fixtures" : "ghost-btn show-all-fixtures only-mobile"}
              onClick={() => setShowAll((value) => !value)}
            >
              {showAll ? copy.showFewerFixtures : copy.showAllFixtures}
            </button>
          ) : null}
        </section>
        <aside className="spotlight-aside">
          {selected ? <FixtureVerdict fixture={selected} placement={placement} /> : <p>{copy.selectFixture}</p>}
        </aside>
      </div>
    </div>
  );
}
