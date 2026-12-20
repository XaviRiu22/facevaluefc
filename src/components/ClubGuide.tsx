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
import { clubs, countryLabel, formatCapacity, formatVerifiedDate, typicalOdds } from "@/lib/clubs";
import { idLabel, oddsLabel, tierLabel } from "@/lib/i18n";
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
          <p>
            {locale === "es"
              ? `${club.name} vende entradas solo en el portal oficial ${club.official_ticket_url}. La venta general: ${club.general_sale_window.es} Membresía: ${club.membership_required.required ? "obligatoria" : "no obligatoria"}${club.membership_required.annual_cost_approx ? `; ${club.membership_required.annual_cost_approx}` : ""}. El rango a precio oficial es ${club.face_value_range_eur.normal_match} en partidos normales y ${club.face_value_range_eur.big_match} en partidos grandes.`
              : `${club.name} tickets are sold only through the official portal at ${club.official_ticket_url}. General sale: ${club.general_sale_window.en} Membership: ${club.membership_required.required ? "required" : "not mandatory"}${club.membership_required.annual_cost_approx ? `; ${club.membership_required.annual_cost_approx}` : ""}. Face-value prices typically run ${club.face_value_range_eur.normal_match} for normal matches and ${club.face_value_range_eur.big_match} for big matches.`}
          </p>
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
                  {club.membership_required.annual_cost_approx ?? copy.membershipNone}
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
                  {club.face_value_range_eur.normal_match} / {club.face_value_range_eur.big_match}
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
