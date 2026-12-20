"use client";

import Link from "next/link";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import {
  hotelsNearStadiumUrl,
  officialTicketUrl,
  p1TravelUrl,
  stadiumTourUrl,
} from "@/config/affiliates";
import { formatEurRange, membershipChip, membershipCost, saleDropSummary } from "@/lib/clubs";
import { getClubMedia, formatFixtureWhen, type Fixture } from "@/lib/media";
import { idLabel, membershipChipLabel, saleOddsLabel } from "@/lib/i18n";
import { buildVerdict } from "@/lib/verdict";

export function FixtureVerdict({ fixture }: { fixture: Fixture }) {
  const { locale, copy } = useLanguage();
  const verdict = buildVerdict(fixture, locale);
  if (!verdict) return null;
  const media = getClubMedia(fixture.home_club_id);
  const p1 = p1TravelUrl(verdict.club, locale);
  const tour = stadiumTourUrl(verdict.club, locale);
  const hotels = hotelsNearStadiumUrl(verdict.club, locale);
  const chip = membershipChip(verdict.club);
  const cost = membershipCost(verdict.club, locale);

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
        <div className="kpi-grid">
          <div className="kpi-tile kpi-hero">
            <p className="kpi-label">{copy.officialPrice}</p>
            <p className="kpi-price">{formatEurRange(verdict.price, locale)}</p>
          </div>
          <div className="kpi-tile">
            <p className="kpi-label">{copy.saleOdds}</p>
            <span className={`odds-pill odds-${verdict.odds}`}>{saleOddsLabel(locale, verdict.odds)}</span>
          </div>
          <div className="kpi-tile">
            <p className="kpi-label">{copy.ticketsDrop}</p>
            <p className="kpi-value">{saleDropSummary(verdict.club, locale)}</p>
          </div>
          <div className="kpi-tile">
            <p className="kpi-label">{copy.membershipAsk}</p>
            <span className={`member-chip member-${chip}`}>{membershipChipLabel(locale, chip)}</span>
          </div>
        </div>

        <div className="buy-block">
          <p className="kpi-label">{copy.whereToBuy}</p>
          <a className="lime-btn buy-primary" href={officialTicketUrl(verdict.club)} target="_blank" rel="noopener noreferrer">
            {copy.officialPortal}
          </a>
          <p className="kpi-label matchday-label">{copy.matchdayOptions}</p>
          <div className="matchday-options">
            {p1 ? (
              <a className="matchday-option" href={p1} target="_blank" rel="noopener noreferrer sponsored">
                <strong>{copy.p1Travel}</strong>
                <span>{copy.p1TravelHint}</span>
              </a>
            ) : null}
            {tour ? (
              <a className="matchday-option" href={tour} target="_blank" rel="noopener noreferrer sponsored">
                <strong>{copy.stadiumTour}</strong>
                <span>{copy.stadiumTourHint}</span>
              </a>
            ) : null}
            <a className="matchday-option" href={hotels} target="_blank" rel="noopener noreferrer sponsored">
              <strong>{copy.hotels}</strong>
              <span>{copy.hotelsHint}</span>
            </a>
          </div>
          <p className="fine-print affiliate-line">{copy.affiliateNote}</p>
        </div>

        <details className="stadium-tips">
          <summary>{copy.matchdayTips}</summary>
          <div className="stadium-tips-body">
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
                  {cost ?? copy.membershipNone}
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
          </div>
        </details>
        <Link href={`/clubs/${verdict.club.id}`} className="text-link club-guide-link">
          {copy.viewGuide}: {verdict.club.name}
        </Link>
      </div>
    </article>
  );
}
