"use client";

import Link from "@/components/LocaleLink";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { cityLabel, getClub } from "@/lib/clubs";
import { formatFixtureDay, formatFixtureTime, formatFixtureWhen, getClubMedia, nextHomeFixtures } from "@/lib/media";
import { useUpcomingNow } from "@/lib/useUpcomingNow";

export function HomePaths() {
  const { locale, copy } = useLanguage();
  const nowMs = useUpcomingNow();
  const nextHomes = nextHomeFixtures(8, nowMs);

  return (
    <>
      <section className="home-paths" aria-labelledby="home-paths-title">
        <h2 id="home-paths-title" className="sr-only">
          {copy.pathsKicker}
        </h2>
        <Link href="/trip-finder" className="home-path">
          <p className="home-path-index">01 · {copy.navTrip}</p>
          <h3>{copy.pathTripTitle}</h3>
          <p>{copy.pathTripLead}</p>
          <span className="home-path-cta">{copy.pathTripCta} →</span>
        </Link>
        <Link href="/scam-check" className="home-path">
          <p className="home-path-index">02 · {copy.navScam}</p>
          <h3>{copy.pathScamTitle}</h3>
          <p>{copy.pathScamLead}</p>
          <span className="home-path-cta">{copy.pathScamCta} →</span>
        </Link>
        <Link href="/clubs" className="home-path">
          <p className="home-path-index">03 · {copy.navClubs}</p>
          <h3>{copy.pathClubsTitle}</h3>
          <p>{copy.pathClubsLead}</p>
          <span className="home-path-cta">{copy.pathClubsCta} →</span>
        </Link>
      </section>

      <section className="next-clubs">
        <div className="panel-head">
          <div>
            <h2>{copy.nextGuidesTitle}</h2>
            <p className="page-lead">{copy.nextGuidesLead}</p>
          </div>
          <Link href="/clubs">{copy.navClubs}</Link>
        </div>
        <div className="next-club-grid">
          {nextHomes.map((fixture) => {
            const club = getClub(fixture.home_club_id);
            const media = getClubMedia(fixture.home_club_id);
            if (!club) return null;
            const day = formatFixtureDay(fixture.date_iso, locale, club.country);
            return (
              <Link key={fixture.id} href={`/clubs/${club.id}`} className="next-club-card">
                <SafeImage src={media?.stadium_photo_url ?? ""} alt={club.stadium} className="club-photo" width={1600} height={900} sizes="(max-width: 859px) 50vw, 300px" />
                <span className="club-photo-overlay" />
                <span className="next-club-copy">
                  <SafeImage src={media?.crest_url ?? ""} alt="" kind="crest" className="crest-md" width={36} height={36} />
                  <strong>{club.name}</strong>
                  <em className="only-mobile">
                    {copy.vs} {fixture.away_team}
                  </em>
                  <em className="only-mobile">
                    {day.day} {day.month} · {formatFixtureTime(fixture, locale, club.country)}
                  </em>
                  <em className="only-desktop">
                    {copy.nextHomeLabel}: {fixture.home_team} {copy.vs} {fixture.away_team}
                  </em>
                  <em className="only-desktop">
                    {formatFixtureWhen(fixture, locale, club.country)} · {cityLabel(fixture.city, locale)}
                  </em>
                  {fixture.sold_out ? <span className="access-pill access-sold_out">{copy.soldOut}</span> : null}
                  {fixture.members_only && !fixture.sold_out ? (
                    <span className="access-pill access-member_window">{copy.membersExchangeOnly}</span>
                  ) : null}
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
