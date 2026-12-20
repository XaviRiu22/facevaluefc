"use client";

import Link from "next/link";
import { AccessPill } from "@/components/AccessPill";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import {
  hotelsNearStadiumUrl,
  officialTicketUrl,
  p1TravelUrl,
  stadiumTourUrl,
} from "@/config/affiliates";
import { getClubMedia, formatFixtureWhen, type Fixture } from "@/lib/media";
import { idLabel, oddsLabel, tierLabel } from "@/lib/i18n";
import { buildVerdict } from "@/lib/verdict";

export function FixtureVerdict({ fixture }: { fixture: Fixture }) {
  const { locale, copy } = useLanguage();
  const verdict = buildVerdict(fixture, locale);
  if (!verdict) return null;
  const media = getClubMedia(fixture.home_club_id);
  const p1 = p1TravelUrl(verdict.club, locale);
  const tour = stadiumTourUrl(verdict.club, locale);
  const hotels = hotelsNearStadiumUrl(verdict.club, locale);

  return (
    <article className="spotlight-card">
      <div className="spotlight-photo">
        <SafeImage
          src={media?.stadium_photo_url ?? ""}
          alt={fixture.stadium}
          className="spotlight-img"
          width={1600}
          height={900}
        />
        <div className="spotlight-overlay" />
        <div className="spotlight-photo-copy">
          <p className="eyebrow">{copy.matchSpotlight}</p>
          <div className="spotlight-crests">
            <SafeImage src={fixture.home_crest} alt={fixture.home_team} kind="crest" className="crest-lg" width={48} height={48} />
            <span>{copy.vs}</span>
            <SafeImage src={fixture.away_crest} alt={fixture.away_team} kind="crest" className="crest-lg" width={48} height={48} />
          </div>
          <h2>
            {fixture.home_team} {copy.vs} {fixture.away_team}
          </h2>
          <p>
            {formatFixtureWhen(fixture.date_iso, locale)} {copy.utc}
          </p>
          <p>
            {fixture.stadium} · {fixture.city}
          </p>
        </div>
      </div>
      <div className="spotlight-body">
        <div className="spotlight-pills">
          <AccessPill access={verdict.access} locale={locale} />
          <span className="soft-pill">
            {copy.faceValueOdds}: {oddsLabel(locale, verdict.odds)}
          </span>
          <span className="soft-pill">{fixture.competition}</span>
          <span className="soft-pill">{tierLabel(locale, fixture.match_tier)}</span>
        </div>
        <p>{verdict.reason}</p>
        <dl className="verdict-facts">
          <div>
            <dt>{copy.saleWindow}</dt>
            <dd>{verdict.saleWindow}</dd>
          </div>
          <div>
            <dt>{copy.membership}</dt>
            <dd>
              {verdict.club.membership_required.required ? copy.membershipRequired : copy.membershipOptional}
              {" · "}
              {verdict.club.membership_required.annual_cost_approx ?? copy.membershipNone}
              <br />
              {verdict.membershipNote}
            </dd>
          </div>
          <div>
            <dt>{copy.idCheck}</dt>
            <dd>
              {idLabel(locale, verdict.club.id_check_strictness.level)} — {verdict.idNote}
            </dd>
          </div>
          <div>
            <dt>{copy.priceRange}</dt>
            <dd>{verdict.price}</dd>
          </div>
          <div>
            <dt>{copy.sittingTogether}</dt>
            <dd>{verdict.sittingAdvice}</dd>
          </div>
        </dl>
        <div className="warning-list">
          <h3>{copy.warnings}</h3>
          <ul>
            {verdict.warnings.map((warning) => (
              <li key={warning}>{warning}</li>
            ))}
          </ul>
        </div>
        <div className="cta-row">
          <a className="lime-btn" href={officialTicketUrl(verdict.club)} target="_blank" rel="noopener noreferrer">
            {copy.officialPortal}
          </a>
          {p1 ? (
            <a className="ghost-btn" href={p1} target="_blank" rel="noopener noreferrer sponsored">
              {copy.p1Travel}
            </a>
          ) : null}
          {tour ? (
            <a className="ghost-btn" href={tour} target="_blank" rel="noopener noreferrer sponsored">
              {copy.stadiumTour}
            </a>
          ) : null}
          <a className="ghost-btn" href={hotels} target="_blank" rel="noopener noreferrer sponsored">
            {copy.hotels}
          </a>
        </div>
        <p className="fine-print">{copy.affiliateNote}</p>
        <Link href={`/clubs/${verdict.club.id}`} className="text-link">
          {copy.viewGuide}: {verdict.club.name}
        </Link>
      </div>
    </article>
  );
}
