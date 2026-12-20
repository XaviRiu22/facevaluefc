"use client";

import { MatchdayOption } from "@/components/MatchdayOption";
import { useLanguage } from "@/components/LanguageProvider";
import { hotelsNearStadiumUrl, p1TravelUrl, stadiumTourUrl } from "@/config/affiliates";
import type { Club } from "@/lib/types";

export function MatchdayOptions({ club }: { club: Club }) {
  const { locale, copy } = useLanguage();
  const p1 = p1TravelUrl(club, locale);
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
