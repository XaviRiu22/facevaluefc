"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { fixtureAdref, officialTicketUrl, p1TravelFixtureLink } from "@/config/affiliates";
import type { Club } from "@/lib/types";
import type { Fixture } from "@/lib/media";

export function FixtureTicketCtas({
  fixture,
  club,
  placement,
  suffix,
}: {
  fixture: Fixture;
  club: Club;
  placement: "home" | "fixture" | "club" | "trip";
  suffix?: string;
}) {
  const { locale, copy } = useLanguage();
  const hospitality = p1TravelFixtureLink(fixture, club, locale, fixtureAdref(placement, fixture, suffix));

  return (
    <div className="fixture-ticket-ctas">
      <a
        className="fixture-cta fixture-cta-official"
        href={officialTicketUrl(club)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.officialTicketsCta}
      </a>
      {hospitality ? (
        <a
          className="fixture-cta fixture-cta-hospitality"
          href={hospitality}
          target="_blank"
          rel="sponsored noopener noreferrer"
        >
          {copy.officialHospitalityCta}
        </a>
      ) : null}
    </div>
  );
}
