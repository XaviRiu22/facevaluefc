"use client";

import { MatchdayOption } from "@/components/MatchdayOption";
import { useLanguage } from "@/components/LanguageProvider";
import { hotelsNearStadiumUrl, p1TravelClubLink, p1TravelFixtureLink, stadiumTourUrl } from "@/config/affiliates";
import type { Club } from "@/lib/types";
import type { Fixture } from "@/lib/media";

export function MatchdayOptions({
  club,
  p1Adref,
  fixture,
}: {
  club: Club;
  p1Adref: string;
  fixture?: Fixture;
}) {
  const { locale, copy } = useLanguage();
  const p1 = fixture
    ? p1TravelFixtureLink(fixture, club, locale, p1Adref)
    : p1TravelClubLink(club, locale, p1Adref);
  const tour = stadiumTourUrl(club, locale);
  const hotels = hotelsNearStadiumUrl(club, locale);

  return (
    <div className="matchday-options">
      {p1 ? <MatchdayOption href={p1} title={copy.p1Travel} hint={copy.p1TravelHint} kind="hospitality" /> : null}
      {tour ? <MatchdayOption href={tour} title={copy.stadiumTour} hint={copy.stadiumTourHint} kind="tour" /> : null}
      <MatchdayOption href={hotels} title={copy.hotels} hint={copy.hotelsHint} kind="hotels" />
    </div>
  );
}
