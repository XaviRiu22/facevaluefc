"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { p1TravelClubLink } from "@/config/affiliates";
import { typicalOdds } from "@/lib/clubs";
import type { Club } from "@/lib/types";

export function P1HospitalityModule({
  club,
  adref,
}: {
  club: Club;
  adref: string;
}) {
  const { locale, copy } = useLanguage();
  const href = p1TravelClubLink(club, locale, adref);
  if (!href) return null;

  const priority =
    club.membership_required.required ||
    typicalOdds(club) === "hard" ||
    typicalOdds(club) === "very_hard";
  const leagueFallback = club.p1_travel_page === "league";

  return (
    <section className={priority ? "p1-module is-priority" : "p1-module"} aria-labelledby={`p1-${club.id}-title`}>
      <p className="p1-badge">{copy.p1Badge}</p>
      <h2 id={`p1-${club.id}-title`}>{copy.p1ModuleTitle}</h2>
      <p className="p1-lead">
        {leagueFallback ? copy.p1LeagueLead.replace("{club}", club.name).replace("{league}", club.league) : copy.p1ModuleLead.replace("{club}", club.name)}
      </p>
      <ul className="p1-advantages">
        <li>
          <strong>{copy.p1AdvOfficial}</strong>
          <span>{copy.p1AdvOfficialBody}</span>
        </li>
        <li>
          <strong>{copy.p1AdvNoMembership}</strong>
          <span>{copy.p1AdvNoMembershipBody}</span>
        </li>
        <li>
          <strong>{copy.p1AdvTogether}</strong>
          <span>{copy.p1AdvTogetherBody}</span>
        </li>
        <li>
          <strong>{copy.p1AdvEticket}</strong>
          <span>{copy.p1AdvEticketBody}</span>
        </li>
      </ul>
      <a className="p1-cta" href={href} target="_blank" rel="sponsored noopener noreferrer">
        {copy.p1Cta}
      </a>
      <p className="fine-print affiliate-line">{copy.p1Disclosure}</p>
    </section>
  );
}
