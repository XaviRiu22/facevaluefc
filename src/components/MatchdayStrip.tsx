"use client";

import { AccessPill } from "@/components/AccessPill";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { getClub } from "@/lib/clubs";
import { formatFixtureWhen, type Fixture } from "@/lib/media";
import { accessStatus } from "@/lib/verdict";

export function MatchdayStrip({
  fixtures,
  selectedId,
  onSelect,
}: {
  fixtures: Fixture[];
  selectedId?: string;
  onSelect: (fixture: Fixture) => void;
}) {
  const { locale, copy } = useLanguage();
  return (
    <div className="match-strip" aria-label={copy.upcoming}>
      {fixtures.map((fixture) => {
        const club = getClub(fixture.home_club_id);
        const access = club ? accessStatus(club, fixture.match_tier) : "hospitality";
        return (
          <button
            key={fixture.id}
            type="button"
            className={selectedId === fixture.id ? "match-chip is-selected" : "match-chip"}
            onClick={() => onSelect(fixture)}
          >
            <span className="match-chip-crests">
              <SafeImage src={fixture.home_crest} alt={fixture.home_team} kind="crest" className="crest-sm" width={22} height={22} />
              <span>{copy.vs}</span>
              <SafeImage src={fixture.away_crest} alt={fixture.away_team} kind="crest" className="crest-sm" width={22} height={22} />
            </span>
            <strong>
              {fixture.home_team} {copy.vs} {fixture.away_team}
            </strong>
            <em>
              {formatFixtureWhen(fixture.date_iso, locale, club?.country)}
            </em>
            <span className="comp-badge">{fixture.competition}</span>
            <AccessPill access={access} locale={locale} />
          </button>
        );
      })}
    </div>
  );
}
