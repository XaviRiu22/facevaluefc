"use client";

import Link from "next/link";
import { AccessPill } from "@/components/AccessPill";
import { AlertSignupForm } from "@/components/AlertSignupForm";
import { FixtureTicketCtas } from "@/components/FixtureTicketCtas";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { cityLabel, getClub } from "@/lib/clubs";
import { formatFixtureDay, formatFixtureWhen, type Fixture } from "@/lib/media";
import { accessStatus } from "@/lib/verdict";

export function FixtureRow({
  fixture,
  selected,
  onSelect,
  placement,
}: {
  fixture: Fixture;
  selected?: boolean;
  onSelect: (fixture: Fixture) => void;
  placement: "home" | "fixture" | "club" | "trip";
}) {
  const { locale, copy } = useLanguage();
  const club = getClub(fixture.home_club_id);
  const day = formatFixtureDay(fixture.date_iso, locale, club?.country);
  const access = club ? accessStatus(club, fixture.match_tier) : "hospitality";

  return (
    <div className="fixture-item">
      <button
        type="button"
        className={selected ? "fixture-row is-selected" : "fixture-row"}
        onClick={() => onSelect(fixture)}
      >
        <span className="date-badge">
          <strong>{day.day}</strong>
          <em>{day.month}</em>
        </span>
        <span className="fixture-teams">
          <span>
            <SafeImage src={fixture.home_crest} alt="" kind="crest" className="crest-sm" width={22} height={22} />
            {fixture.home_team}
          </span>
          <span>
            <SafeImage src={fixture.away_crest} alt="" kind="crest" className="crest-sm" width={22} height={22} />
            {fixture.away_team}
          </span>
        </span>
        <span className="fixture-meta">
          <strong>{fixture.competition}</strong>
          <em>
            {fixture.stadium} · {cityLabel(fixture.city, locale)}
          </em>
          <em>
            {formatFixtureWhen(fixture.date_iso, locale, club?.country)}
          </em>
        </span>
        <AccessPill access={access} locale={locale} />
      </button>
      {club ? <FixtureTicketCtas fixture={fixture} club={club} placement={placement} /> : null}
      {club ? (
        <Link href={`/clubs/${club.id}`} className="fixture-guide-link">
          {copy.clubGuideLink}: {club.name}
        </Link>
      ) : null}
      {club && (placement === "home" || placement === "fixture") ? (
        <AlertSignupForm
          compact
          scope="match"
          clubSlug={club.id}
          clubName={club.name}
          fixtureId={fixture.id}
          fixtureLabel={`${fixture.home_team} vs ${fixture.away_team} · ${fixture.date_iso.slice(0, 10)}`}
        />
      ) : null}
    </div>
  );
}
