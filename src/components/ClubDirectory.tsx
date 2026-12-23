"use client";

import Link from "@/components/LocaleLink";
import { useMemo, useState } from "react";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { cityLabel, clubs, formatCapacity, formatPriceRange, isPriceVerified, leagues, oddsRank, typicalOdds } from "@/lib/clubs";
import { idLabel, oddsLabel } from "@/lib/i18n";
import { getClubMedia } from "@/lib/media";
import type { Club, IdCheckLevel, OddsLevel } from "@/lib/types";

type SortKey = "name" | "league" | "city" | "capacity" | "odds" | "id";
const idRank: Record<IdCheckLevel, number> = { standard: 0, moderate: 1, strict: 2 };

export function ClubDirectory({ showTable = true, initialQuery = "" }: { showTable?: boolean; initialQuery?: string }) {
  const { locale, copy } = useLanguage();
  const [query, setQuery] = useState(initialQuery);
  const [league, setLeague] = useState("all");
  const [difficulty, setDifficulty] = useState<"all" | OddsLevel>("all");
  const [idCheck, setIdCheck] = useState<"all" | IdCheckLevel>("all");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const [showFilters, setShowFilters] = useState(false);
  const [showCompare, setShowCompare] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = clubs.filter((club) => {
      const hay = `${club.name} ${club.city} ${cityLabel(club.city, locale)} ${club.stadium} ${club.league}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (league !== "all" && club.league !== league) return false;
      if (difficulty !== "all" && typicalOdds(club) !== difficulty) return false;
      if (idCheck !== "all" && club.id_check_strictness.level !== idCheck) return false;
      return true;
    });
    const dir = sortDir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => compare(a, b, sortKey) * dir);
  }, [query, league, difficulty, idCheck, sortKey, sortDir, locale]);

  function toggleSort(next: SortKey) {
    if (sortKey === next) setSortDir((value) => (value === "asc" ? "desc" : "asc"));
    else {
      setSortKey(next);
      setSortDir("asc");
    }
  }

  return (
    <section className={showFilters ? "club-directory is-expanded" : "club-directory"}>
      <div className="filters club-filters">
        <label>
          <span>{copy.searchClubs}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={copy.searchClubsPlaceholder} />
        </label>
        <label className="filter-extra">
          <span>{copy.filterLeague}</span>
          <select value={league} onChange={(event) => setLeague(event.target.value)}>
            <option value="all">{copy.filterAll}</option>
            {leagues.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="filter-extra">
          <span>{copy.filterDifficulty}</span>
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value as "all" | OddsLevel)}>
            <option value="all">{copy.filterAll}</option>
            <option value="easy">{copy.oddsEasy}</option>
            <option value="moderate">{copy.oddsModerate}</option>
            <option value="hard">{copy.oddsHard}</option>
            <option value="very_hard">{copy.oddsVeryHard}</option>
          </select>
        </label>
        <label className="filter-extra">
          <span>{copy.filterId}</span>
          <select value={idCheck} onChange={(event) => setIdCheck(event.target.value as "all" | IdCheckLevel)}>
            <option value="all">{copy.filterAll}</option>
            <option value="standard">{copy.idStandard}</option>
            <option value="moderate">{copy.idModerate}</option>
            <option value="strict">{copy.idStrict}</option>
          </select>
        </label>
        <button
          type="button"
          className="finder-more only-mobile"
          aria-expanded={showFilters}
          onClick={() => setShowFilters((value) => !value)}
        >
          {showFilters ? copy.fewerFilters : copy.moreFilters}
        </button>
      </div>
      <p className="fine-print">
        {filtered.length} {copy.clubsCount}. {copy.difficultyHint}
      </p>
      {filtered.length === 0 ? <p className="empty-state">{copy.noClubs}</p> : null}

      <div className="club-photo-grid">
        {filtered.map((club) => {
          const media = getClubMedia(club.id);
          return (
            <Link key={club.id} href={`/clubs/${club.id}`} className="club-photo-card">
              <SafeImage src={media?.stadium_photo_url ?? ""} alt={club.stadium} className="club-photo" width={1600} height={900} sizes="(max-width: 859px) 50vw, 400px" />
              <span className="club-photo-overlay" />
              <span className="club-photo-copy">
                <SafeImage src={media?.crest_url ?? ""} alt="" kind="crest" className="crest-md" width={36} height={36} />
                <strong>{club.name}</strong>
                <em>
                  {cityLabel(club.city, locale)}
                  <span className="only-desktop"> · {club.stadium}</span>
                </em>
                <span className={`odds-pill odds-${typicalOdds(club)}`}>{oddsLabel(locale, typicalOdds(club))}</span>
              </span>
            </Link>
          );
        })}
      </div>

      {showTable ? (
      <>
      <button
        type="button"
        className="ghost-btn show-all-fixtures compare-toggle only-mobile"
        aria-expanded={showCompare}
        onClick={() => setShowCompare((value) => !value)}
      >
        {showCompare ? copy.hideCompare : copy.showCompare}
      </button>
      <div className={showCompare ? "table-wrap" : "table-wrap is-mobile-extra"}>
        <table className="club-table">
          <thead>
            <tr>
              <th onClick={() => toggleSort("name")}>{copy.colClub}</th>
              <th onClick={() => toggleSort("league")}>{copy.colLeague}</th>
              <th onClick={() => toggleSort("city")}>{copy.colCity}</th>
              <th>{copy.colStadium}</th>
              <th onClick={() => toggleSort("capacity")}>{copy.colCapacity}</th>
              <th onClick={() => toggleSort("odds")}>{copy.colOdds}</th>
              <th onClick={() => toggleSort("id")}>{copy.colId}</th>
              <th>{copy.colMember}</th>
              <th>{copy.colPrice}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((club) => {
              const media = getClubMedia(club.id);
              return (
                <tr key={club.id}>
                  <td>
                    <Link href={`/clubs/${club.id}`} className="table-club">
                      <SafeImage src={media?.crest_url ?? ""} alt="" kind="crest" className="crest-sm" width={22} height={22} />
                      {club.name}
                    </Link>
                  </td>
                  <td>{club.league}</td>
                  <td>{cityLabel(club.city, locale)}</td>
                  <td>{club.stadium}</td>
                  <td>{formatCapacity(club.capacity, locale)}</td>
                  <td>
                    <span className={`odds-pill odds-${typicalOdds(club)}`}>{oddsLabel(locale, typicalOdds(club))}</span>
                  </td>
                  <td>{idLabel(locale, club.id_check_strictness.level)}</td>
                  <td>{club.membership_required.required ? copy.membershipRequired : copy.membershipOptional}</td>
                  <td>
                    {isPriceVerified(club) ? "" : "≈ "}
                    {formatPriceRange(club.face_value_range.normal_match, locale)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      </>
      ) : null}
    </section>
  );
}

function compare(a: Club, b: Club, key: SortKey): number {
  if (key === "capacity") return a.capacity - b.capacity;
  if (key === "odds") return oddsRank[typicalOdds(a)] - oddsRank[typicalOdds(b)];
  if (key === "id") return idRank[a.id_check_strictness.level] - idRank[b.id_check_strictness.level];
  return a[key].localeCompare(b[key]);
}
