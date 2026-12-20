"use client";

import Link from "next/link";
import { AlertSignup } from "@/components/AlertSignup";
import { FixtureExplorer } from "@/components/FixtureExplorer";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import {
  hotelsNearStadiumUrl,
  officialTicketUrl,
  p1TravelUrl,
  stadiumTourUrl,
} from "@/config/affiliates";
import {
  clubs,
  countryLabel,
  formatCapacity,
  formatEurRange,
  formatVerifiedDate,
  membershipChip,
  membershipCost,
  saleDropSummary,
  typicalOdds,
} from "@/lib/clubs";
import { idLabel, membershipChipLabel, oddsLabel, saleOddsLabel, tierLabel } from "@/lib/i18n";
import { getClubMedia } from "@/lib/media";
import type { Club, MatchTier } from "@/lib/types";

const tiers: MatchTier[] = ["normal_league", "big_derby", "ucl_knockout"];

export function ClubGuide({ club }: { club: Club }) {
  const { locale, copy } = useLanguage();
  const media = getClubMedia(club.id);
  const p1 = p1TravelUrl(club, locale);
  const tour = stadiumTourUrl(club, locale);
  const hotels = hotelsNearStadiumUrl(club, locale);
  const related = clubs.filter((item) => item.league === club.league && item.id !== club.id).slice(0, 4);
  const chip = membershipChip(club);
  const cost = membershipCost(club, locale);
  const normalPrice = formatEurRange(club.face_value_range_eur.normal_match, locale);
  const bigPrice = formatEurRange(club.face_value_range_eur.big_match, locale);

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
          <h1>{club.name}</h1>
          <p>
            {club.stadium} · {club.city}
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
              <p className="kpi-label">{copy.officialPrice}</p>
              <p className="kpi-price">{normalPrice}</p>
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
            <a className="lime-btn buy-primary" href={officialTicketUrl(club)} target="_blank" rel="noopener noreferrer">
              {copy.officialPortal}
            </a>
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

        <FixtureExplorer clubId={club.id} showStrip />

        <section>
          <h2>{copy.quickFacts}</h2>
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
                <th>{copy.priceRange}</th>
                <td>
                  {normalPrice} / {bigPrice}
                </td>
              </tr>
              <tr>
                <th>{copy.lastVerified}</th>
                <td>{formatVerifiedDate(club.last_verified, locale)}</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section>
          <h2>{copy.matchOdds}</h2>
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
        </section>

        <section className="split-2">
          <div>
            <h2>{copy.bestSections}</h2>
            <p>{club.best_neutral_sections[locale]}</p>
          </div>
          <div>
            <h2>{copy.scamTitle}</h2>
            <ul>
              {club.scam_and_gotcha_warnings.map((warning) => (
                <li key={warning.en}>{warning[locale]}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="split-2">
          <div>
            <h2>{copy.transit}</h2>
            <p>{club.transit_to_stadium[locale]}</p>
          </div>
          <div>
            <h2>{copy.preMatch}</h2>
            <p>{club.pre_match_area[locale]}</p>
          </div>
        </section>

        <section>
          <h2>{copy.tourHotels}</h2>
          <p>
            {club.has_stadium_tour.available ? copy.tourAvailable : copy.tourUnavailable}:{" "}
            {club.has_stadium_tour.tour_name[locale]}
          </p>
          <div className="cta-row">
            <a className="lime-btn" href={officialTicketUrl(club)} target="_blank" rel="noopener noreferrer">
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
          {media ? (
            <p className="fine-print">
              {copy.photoCredit}: {media.stadium_photo_source} · {media.stadium_photo_license}
            </p>
          ) : null}
        </section>

        <AlertSignup clubId={club.id} source="club" />

        {related.length > 0 ? (
          <section className="related-row">
            {related.map((item) => {
              const relatedMedia = getClubMedia(item.id);
              return (
                <Link key={item.id} href={`/clubs/${item.id}`} className="related-chip">
                  <SafeImage src={relatedMedia?.crest_url ?? ""} alt="" kind="crest" className="crest-sm" width={22} height={22} />
                  {item.name}
                </Link>
              );
            })}
          </section>
        ) : null}
      </div>
    </article>
  );
}
