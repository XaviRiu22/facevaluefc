"use client";

import Link from "@/components/LocaleLink";
import { AlertSignupForm } from "@/components/AlertSignupForm";
import { ClubFaq } from "@/components/ClubFaq";
import { FixtureExplorer } from "@/components/FixtureExplorer";
import { Fold } from "@/components/Fold";
import { MatchdayOptions } from "@/components/MatchdayOptions";
import { PhotoCredit } from "@/components/PhotoCredit";
import { P1HospitalityModule } from "@/components/P1HospitalityModule";
import { RelatedClubs } from "@/components/RelatedClubs";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { officialTicketUrl, slugToAdrefPart } from "@/config/affiliates";
import {
  cityLabel,
  countryLabel,
  formatCapacity,
  formatPriceRange,
  formatVerifiedDate,
  isPriceVerified,
  membershipChip,
  membershipCost,
  saleDropSummary,
  typicalOdds,
} from "@/lib/clubs";
import { idLabel, membershipChipLabel, oddsLabel, saleOddsLabel, tierLabel } from "@/lib/i18n";
import { getClubMedia } from "@/lib/media";
import { premierLeagueGuideClubIds } from "@/lib/premierLeagueGuide";
import type { Club, MatchTier } from "@/lib/types";

const tiers: MatchTier[] = ["normal_league", "big_derby", "ucl_knockout"];

export function ClubGuide({ club }: { club: Club }) {
  const { locale, copy } = useLanguage();
  const media = getClubMedia(club.id);
  const chip = membershipChip(club);
  const cost = membershipCost(club, locale);
  const normalPrice = formatPriceRange(club.face_value_range.normal_match, locale);
  const bigPrice = formatPriceRange(club.face_value_range.big_match, locale);
  const europeanPrice = club.face_value_range.european_match
    ? formatPriceRange(club.face_value_range.european_match, locale)
    : null;
  const portalUrl = officialTicketUrl(club);
  const clubAdref = slugToAdrefPart(club.id);

  return (
    <article className="club-guide">
      <section className="club-hero">
        <SafeImage src={media?.stadium_photo_url ?? ""} alt={club.stadium} className="club-hero-img" eager width={1600} height={900} />
        <div className="club-hero-overlay" />
        <div className="wrap club-hero-copy">
          <SafeImage src={media?.crest_url ?? ""} alt={club.name} kind="crest" className="crest-xl" eager width={72} height={72} />
          <p className="eyebrow">
            {club.league} · {countryLabel(club.country, locale)}
          </p>
          <h1>{copy.clubTicketsTitle.replace("{club}", club.name)}</h1>
          <p>
            {club.stadium} · {cityLabel(club.city, locale)}
          </p>
          <span className={`odds-pill odds-${typicalOdds(club)}`}>{oddsLabel(locale, typicalOdds(club))}</span>
        </div>
      </section>

      <div className="wrap club-guide-body">
        <p className="crumb">
          <Link href="/clubs">{copy.navClubs}</Link>
          <span>/</span>
          <span>{club.name}</span>
        </p>

        <section className="quick-answer">
          <h2>{copy.quickAnswer}</h2>
          <div className="kpi-grid club-kpi-grid">
            <div className="kpi-tile kpi-hero">
              <p className="kpi-label">{isPriceVerified(club) ? copy.officialPrice : copy.guidePrice}</p>
              <p className="kpi-price">{normalPrice}</p>
              <p className="fine-print">
                {copy.bigMatchPrice}: {bigPrice}
                {europeanPrice ? (
                  <>
                    <br />
                    {copy.europeanMatchPrice}: {europeanPrice}
                  </>
                ) : null}
              </p>
            </div>
            <div className="kpi-tile">
              <p className="kpi-label">{copy.saleOdds}</p>
              <span className={`odds-pill odds-${typicalOdds(club)}`}>{saleOddsLabel(locale, typicalOdds(club))}</span>
            </div>
            <div className="kpi-tile">
              <p className="kpi-label">{copy.ticketsDrop}</p>
              <p className="kpi-value">{saleDropSummary(club, locale)}</p>
            </div>
            <div className="kpi-tile">
              <p className="kpi-label">{copy.membershipAsk}</p>
              <span className={`member-chip member-${chip}`}>{membershipChipLabel(locale, chip)}</span>
            </div>
          </div>
          <div className="buy-block">
            <a className="lime-btn buy-primary" href={portalUrl} target="_blank" rel="noopener noreferrer">
              {copy.officialPortal}
            </a>
            <p className="fine-print">
              {copy.officialPortalLink}:{" "}
              <a href={portalUrl} target="_blank" rel="noopener noreferrer">
                {portalUrl.replace(/^https?:\/\//, "")}
              </a>
            </p>
          </div>
          <P1HospitalityModule club={club} adref={`club_${clubAdref}_hospitality`} />
          <div className="buy-block">
            <p className="kpi-label matchday-label">{copy.matchdayOptions}</p>
            <MatchdayOptions club={club} p1Adref={`club_${clubAdref}_steps`} />
            <p className="fine-print affiliate-line">{copy.affiliateNote}</p>
          </div>
          <details className="stadium-tips">
            <summary>{copy.matchdayTips}</summary>
            <div className="stadium-tips-body">
              <p>
                {locale === "es"
                  ? `${club.name} vende entradas solo en el portal oficial. La venta general: ${club.general_sale_window.es} Membresía: ${club.membership_required.required ? "obligatoria" : "no obligatoria"}${cost ? `; ${cost}` : ""}. ${club.membership_required.note.es}`
                  : `${club.name} tickets are sold only through the official portal. General sale: ${club.general_sale_window.en} Membership: ${club.membership_required.required ? "required" : "not mandatory"}${cost ? `; ${cost}` : ""}. ${club.membership_required.note.en}`}
              </p>
              <p>
                {idLabel(locale, club.id_check_strictness.level)} — {club.id_check_strictness.note[locale]}
              </p>
              <p>{club.best_neutral_sections[locale]}</p>
            </div>
          </details>
        </section>

        {club.id === "aston-villa" ? (
          <section className="quick-answer">
            <h2>{copy.boxingDayTravelTitle}</h2>
            <p>{copy.boxingDayTravel}</p>
          </section>
        ) : null}

        {premierLeagueGuideClubIds.has(club.id) ? (
          <Link href="/guides/premier-league-tickets-without-membership" className="guide-teaser">
            <span>{copy.premierLeagueTeaser}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : null}

        <FixtureExplorer clubId={club.id} showStrip placement="club" />

        <Fold title={copy.quickFacts}>
          <table className="facts-table">
            <tbody>
              <tr>
                <th>{copy.stadium}</th>
                <td>{club.stadium}</td>
              </tr>
              <tr>
                <th>{copy.capacity}</th>
                <td>{formatCapacity(club.capacity, locale)}</td>
              </tr>
              <tr>
                <th>{copy.saleWindow}</th>
                <td>{club.general_sale_window[locale]}</td>
              </tr>
              <tr>
                <th>{copy.membership}</th>
                <td>
                  {club.membership_required.required ? copy.membershipRequired : copy.membershipOptional}
                  {" · "}
                  {cost ?? copy.membershipNone}
                  <br />
                  {club.membership_required.note[locale]}
                </td>
              </tr>
              <tr>
                <th>{copy.idCheck}</th>
                <td>
                  {idLabel(locale, club.id_check_strictness.level)} — {club.id_check_strictness.note[locale]}
                </td>
              </tr>
              <tr>
                <th>{isPriceVerified(club) ? copy.priceRange : copy.guidePrice}</th>
                <td>
                  {copy.normalMatchPrice}: {normalPrice}
                  <br />
                  {copy.bigMatchPrice}: {bigPrice}
                  {europeanPrice ? (
                    <>
                      <br />
                      {copy.europeanMatchPrice}: {europeanPrice}
                    </>
                  ) : null}
                </td>
              </tr>
              <tr>
                <th>{copy.officialPortalLink}</th>
                <td>
                  <a href={portalUrl} target="_blank" rel="noopener noreferrer">
                    {portalUrl}
                  </a>
                </td>
              </tr>
              <tr>
                <th>{copy.lastVerified}</th>
                <td>{formatVerifiedDate(club.last_verified, locale)}</td>
              </tr>
            </tbody>
          </table>
        </Fold>

        <Fold title={copy.matchOdds}>
          <div className="odds-stack">
            {tiers.map((tier) => (
              <div key={tier} className="odds-row">
                <div>
                  <h3>{tierLabel(locale, tier)}</h3>
                  <p>{club.tourist_odds[tier].reason[locale]}</p>
                </div>
                <span className={`odds-pill odds-${club.tourist_odds[tier].level}`}>
                  {oddsLabel(locale, club.tourist_odds[tier].level)}
                </span>
              </div>
            ))}
          </div>
        </Fold>

        <section className="split-2">
          <Fold as="div" title={copy.bestSections}>
            <p>{club.best_neutral_sections[locale]}</p>
          </Fold>
          <Fold as="div" title={copy.scamTitle}>
            <ul>
              {club.scam_and_gotcha_warnings.map((warning) => (
                <li key={warning.en}>{warning[locale]}</li>
              ))}
            </ul>
          </Fold>
        </section>

        <section className="split-2">
          <Fold as="div" title={copy.transit}>
            <p>{club.transit_to_stadium[locale]}</p>
          </Fold>
          <Fold as="div" title={copy.preMatch}>
            <p>{club.pre_match_area[locale]}</p>
          </Fold>
        </section>

        <section className="tour-hotels">
          <h2>{copy.tourHotels}</h2>
          <p>
            {club.has_stadium_tour.available ? copy.tourAvailable : copy.tourUnavailable}:{" "}
            {club.has_stadium_tour.tour_name[locale]}
          </p>
          <div className="buy-block">
            <a className="lime-btn buy-primary" href={portalUrl} target="_blank" rel="noopener noreferrer">
              {copy.officialPortal}
            </a>
            <MatchdayOptions club={club} p1Adref={`club_${clubAdref}_footer`} />
          </div>
          <p className="fine-print">{copy.affiliateNote}</p>
          {media ? (
            <PhotoCredit photo={media} />
          ) : null}
        </section>

        <ClubFaq club={club} />

        <AlertSignupForm scope="club" clubSlug={club.id} clubName={club.name} />

        <RelatedClubs club={club} />
      </div>
    </article>
  );
}
