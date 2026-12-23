"use client";

import Link from "@/components/LocaleLink";
import { MatchdayOptions } from "@/components/MatchdayOptions";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { fixtureAdref, officialTicketUrl, p1TravelFixtureLink } from "@/config/affiliates";
import { cityLabel, formatPriceRange, membershipChip, membershipCost, saleDropSummary } from "@/lib/clubs";
import { getClubMedia, formatFixtureWhen, type Fixture } from "@/lib/media";
import { idLabel, membershipChipLabel, saleOddsLabel } from "@/lib/i18n";
import { buildVerdict } from "@/lib/verdict";

export function FixtureVerdict({
  fixture,
  placement = "fixture",
}: {
  fixture: Fixture;
  placement?: "home" | "fixture" | "club" | "trip";
}) {
  const { locale, copy } = useLanguage();
  const verdict = buildVerdict(fixture, locale);
  if (!verdict) return null;
  const hospitality = p1TravelFixtureLink(
    fixture,
    verdict.club,
    locale,
    fixtureAdref(placement, fixture, "spotlight"),
  );
  const media = getClubMedia(fixture.home_club_id);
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
          sizes="(max-width: 859px) 100vw, 440px"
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
            {formatFixtureWhen(fixture, locale, verdict.club.country)}
          </p>
          <p>
            {fixture.stadium} · {cityLabel(fixture.city, locale)}
          </p>
        </div>
      </div>
      <div className="spotlight-body">
        <div className="kpi-grid">
          <div className="kpi-tile kpi-hero">
            <p className="kpi-label">{verdict.priceVerified ? copy.officialPrice : copy.guidePrice}</p>
            <p className="kpi-price">{formatPriceRange(verdict.price, locale)}</p>
          </div>
          <div className="kpi-tile">
            <p className="kpi-label">{copy.saleOdds}</p>
            {fixture.sold_out ? (
              <span className="access-pill access-sold_out">{copy.soldOut}</span>
            ) : (
              <span className={`odds-pill odds-${verdict.odds}`}>{saleOddsLabel(locale, verdict.odds)}</span>
            )}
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
          {hospitality ? (
            <a className="fixture-cta fixture-cta-hospitality p1-cta-block" href={hospitality} target="_blank" rel="sponsored noopener noreferrer">
              {copy.officialHospitalityCta}
            </a>
          ) : null}
          <p className="kpi-label matchday-label">{copy.matchdayOptions}</p>
          <MatchdayOptions
            club={verdict.club}
            fixture={fixture}
            p1Adref={fixtureAdref(placement, fixture, "matchday")}
          />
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
