"use client";

import Link from "@/components/LocaleLink";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { boxingDayGuide, isPlayed, playedDates, type BoxingDayMatch, type BoxingDayStatus } from "@/lib/boxingDayGuide";
import { fixtureAdrefDate, hasP1TravelEvent, p1TravelFixtureLink } from "@/config/affiliates";
import { formatPriceRange, formatVerifiedDate, getClub } from "@/lib/clubs";
import { fixtures, formatFixtureDay, formatFixtureTime, getClubMedia } from "@/lib/media";
import type { Locale } from "@/lib/types";
import { useUpcomingNow } from "@/lib/useUpcomingNow";

const text = {
  en: {
    kicker: "England and Scotland",
    title: "Boxing Day & Festive UK Football Tickets (26–30 Dec 2026):",
    titleSub: "Official Face Value Guide",
    answer:
      "Most Premier League games are members only or sold out. In Edinburgh, Hibernian v St Mirren on 30 December costs £10. The 26 December games have been played.",
    checked: "Checked on official sites on",
    general: "On general sale",
    generalLead: "No membership needed. Being on sale does not mean seats are left, so check before you book travel.",
    restricted: "Members or past buyers",
    restrictedLead: "You need a membership or an earlier purchase from the club.",
    sold_out: "Sold out",
    sold_outLead: "The club has no tickets left. Some clubs resell season-ticket holders' seats on an official exchange.",
    played: "Already played",
    playedOn: "Played on",
    empty: "All the matches in this section have been played.",
    seePrice: "Price on club site",
    adult: "adult",
    membership: "Adult membership",
    hospitality: "Official hospitality, no membership",
    disclosure:
      "Hospitality links go to P1 Travel, an authorised seller. It costs more than a standard ticket. We may earn a commission if you book, at no extra cost to you.",
    planB: "Best value official plan B",
    planBText: "Every general admission ticket at Easter Road, Edinburgh. No membership needed.",
    resale: "Before you use a resale site",
    buy: "Club tickets",
    details: "Club details",
    source: "Source",
    guide: "Ticket guide",
    travel: "Trains on 26 December",
    travelLead: "Sort out transport before you buy.",
    faq: "Quick questions",
    missing: "We could not confirm ticket sales for",
    more: "See every fixture",
  },
  es: {
    kicker: "Inglaterra y Escocia",
    title: "Entradas de fútbol para Boxing Day y Navidad en Reino Unido (26–30 dic 2026):",
    titleSub: "guía de precios oficiales",
    answer:
      "Casi toda la Premier es solo para socios o está agotada. En Edimburgo, Hibernian - St Mirren del 30 de diciembre cuesta 10 £. Los partidos del 26 de diciembre ya se han jugado.",
    checked: "Comprobado en webs oficiales el",
    general: "En venta general",
    generalLead: "Sin ser socio. Que esté a la venta no significa que queden entradas: míralo antes de reservar viaje.",
    restricted: "Socios o antiguos compradores",
    restrictedLead: "Necesitas ser socio o haber comprado antes en el club.",
    sold_out: "Agotados",
    sold_outLead: "Al club no le quedan entradas. Algunos clubes revenden asientos de abonados en su reventa oficial.",
    played: "Ya jugados",
    playedOn: "Jugado el",
    empty: "Todos los partidos de esta sección ya se han jugado.",
    seePrice: "Precio en la web del club",
    adult: "adulto",
    membership: "Hacerse socio (adulto):",
    hospitality: "Hospitalidad oficial, sin ser socio",
    disclosure:
      "Los enlaces de hospitalidad llevan a P1 Travel, vendedor autorizado. Cuesta más que una entrada normal. Podemos cobrar una comisión si reservas, sin coste extra para ti.",
    planB: "El mejor plan B oficial",
    planBText: "Todas las entradas de admisión general en Easter Road, Edimburgo. Sin ser socio.",
    resale: "Antes de usar una web de reventa",
    buy: "Entradas del club",
    details: "Ver en el club",
    source: "Fuente",
    guide: "Guía de entradas",
    travel: "Trenes el 26 de diciembre",
    travelLead: "Resuelve el transporte antes de comprar.",
    faq: "Preguntas rápidas",
    missing: "No hemos podido confirmar la venta de",
    more: "Ver todos los partidos",
  },
} satisfies Record<Locale, Record<string, string>>;

/** P1 Travel link, only when it sells this exact match. */
function boxingDayHospitality(match: BoxingDayMatch, locale: Locale): string | null {
  const club = match.club_id ? getClub(match.club_id) : undefined;
  const fixture = fixtures.find(
    (item) => item.home_club_id === match.club_id && item.date_iso === match.date_iso,
  );
  if (!club || !fixture || !hasP1TravelEvent(fixture)) return null;
  const adref = `guide_boxing_day_${fixture.home_club_id}_${fixture.away_team}_${fixtureAdrefDate(fixture)}`;
  return p1TravelFixtureLink(fixture, club, locale, adref);
}

/** Kick-off in UK time and New York time, for fans planning from the US. */
function kickOffTimes(match: BoxingDayMatch, locale: Locale): string {
  const newYork = new Intl.DateTimeFormat(locale === "es" ? "es-ES" : "en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: locale === "en",
    timeZone: "America/New_York",
  }).format(new Date(match.date_iso));
  return `${formatFixtureTime(match, locale, "England")} · ${newYork} ET`;
}

const sections: BoxingDayStatus[] = ["general", "restricted", "sold_out"];
const pillClass: Record<BoxingDayStatus, string> = {
  general: "access-face_value",
  restricted: "access-member_window",
  sold_out: "access-sold_out",
};

function MatchRow({ match, locale }: { match: BoxingDayMatch; locale: Locale }) {
  const c = text[locale];
  const day = formatFixtureDay(match.date_iso, locale, "England");
  const onSale = match.status === "general";
  const hospitality = onSale ? null : boxingDayHospitality(match, locale);
  return (
    <li className="london-match">
      <time className="london-date" dateTime={match.date_iso}>
        <strong>{day.day}</strong>
        <span>{day.weekday}</span>
      </time>
      <div className="london-teams">
        <h3>
          <span>
            <SafeImage src={match.home_crest} alt="" kind="crest" className="crest-md" width={36} height={36} />
            {match.home}
          </span>
          <span className="sr-only"> v </span>
          <span>
            <SafeImage src={match.away_crest} alt="" kind="crest" className="crest-md" width={36} height={36} />
            {match.away}
          </span>
        </h3>
        <p>
          {match.competition} · {match.venue}
        </p>
        <p className="london-times">{kickOffTimes(match, locale)}</p>
      </div>
      <div className="london-sale">
        {match.price ? (
          <p className="london-price">
            {formatPriceRange(match.price, locale)} <small>{c.adult}</small>
          </p>
        ) : match.status === "restricted" ? (
          <p className="london-price">
            <small>{c.seePrice}</small>
          </p>
        ) : null}
        <span className={`access-pill ${pillClass[match.status]}`}>{c[match.status]}</span>
        {match.membership_price ? (
          <p className="london-note">
            {c.membership}{" "}
            <a href={match.membership_url} target="_blank" rel="noopener noreferrer">
              {formatPriceRange(match.membership_price, locale)}
            </a>
          </p>
        ) : null}
        <p className="london-note">
          {match.note[locale]}{" "}
          <a href={match.source_url} target="_blank" rel="noopener noreferrer">
            {c.source}
          </a>
          {match.club_id ? (
            <>
              {" · "}
              <Link href={`/clubs/${match.club_id}`}>{c.guide}</Link>
            </>
          ) : null}
        </p>
        {hospitality ? (
          <p className="london-note">
            <a href={hospitality} target="_blank" rel="sponsored noopener noreferrer">
              {c.hospitality}
              <span className="sr-only">
                : {match.home} v {match.away}
              </span>
            </a>
          </p>
        ) : null}
      </div>
      <a className={onSale ? "lime-btn" : "ghost-btn"} href={match.buy_url} target="_blank" rel="noopener noreferrer">
        {onSale ? c.buy : c.details}
        <span className="sr-only">: {match.home}</span>
      </a>
    </li>
  );
}

/** Compact row for a finished match: no price and no ticket button. */
function PlayedRow({ match, locale }: { match: BoxingDayMatch; locale: Locale }) {
  return (
    <li>
      <h3>
        <SafeImage src={match.home_crest} alt="" kind="crest" className="crest-md" width={28} height={28} />
        <SafeImage src={match.away_crest} alt="" kind="crest" className="crest-md" width={28} height={28} />
        <span>
          {match.home} {locale === "es" ? "-" : "v"} {match.away}
        </span>
      </h3>
      <p>
        {text[locale].playedOn} <time dateTime={match.date_iso}>{playedDates([match], locale)}</time>
      </p>
    </li>
  );
}

export function BoxingDayGuidePage() {
  const { locale } = useLanguage();
  const c = text[locale];
  const nowMs = useUpcomingNow();
  const heroPhoto = getClubMedia("west-ham");
  const upcoming = boxingDayGuide.matches.filter((match) => Date.parse(match.date_iso) > nowMs);
  const played = boxingDayGuide.matches.filter((match) => isPlayed(match, nowMs));

  const planB = upcoming.find((match) => match.home === "Hibernian" && match.status === "general");

  return (
    <main id="content" className="london-guide boxing-guide">
      <header className="london-hero">
        <SafeImage src="/stadiums/west-ham-1280.webp" alt="London Stadium" className="hero-img" eager width={1280} height={720} />
        <div className="hero-overlay" />
        <div className="wrap london-hero-copy">
          <p className="eyebrow">{c.kicker}</p>
          <h1>
            {c.title} <span>{c.titleSub}</span>
          </h1>
          <p className="london-answer">{c.answer}</p>
          <p className="london-checked">
            {c.checked} {formatVerifiedDate(boxingDayGuide.checked, locale)}
          </p>
        </div>
      </header>

      <div className="wrap london-body">
        {planB ? (
          <section className="boxing-plan-b" aria-labelledby="boxing-plan-b">
            <p className="boxing-plan-b-price">{planB.price ? formatPriceRange(planB.price, locale) : null}</p>
            <div>
              <p className="boxing-plan-b-label">{c.planB}</p>
              <h2 id="boxing-plan-b">
                {planB.home} {locale === "es" ? "-" : "v"} {planB.away}
              </h2>
              <p>{c.planBText}</p>
              <p>
                {formatFixtureDay(planB.date_iso, locale, "Scotland").day}{" "}
                {formatFixtureDay(planB.date_iso, locale, "Scotland").month} · {kickOffTimes(planB, locale)}
              </p>
            </div>
            <a className="lime-btn" href={planB.buy_url} target="_blank" rel="noopener noreferrer">
              {c.buy}
              <span className="sr-only">: {planB.home}</span>
            </a>
          </section>
        ) : null}
        {sections.map((status) => {
          const matches = upcoming.filter((match) => match.status === status);
          return (
            <section key={status} aria-labelledby={`boxing-${status}`}>
              <h2 id={`boxing-${status}`}>{c[status]}</h2>
              <p className="page-lead">{c[`${status}Lead`]}</p>
              {matches.length === 0 ? <p className="empty-state">{c.empty}</p> : null}
              <ol className="london-board">
                {matches.map((match) => (
                  <MatchRow key={`${match.home}-${match.date_iso}`} match={match} locale={locale} />
                ))}
              </ol>
            </section>
          );
        })}
        <p className="fine-print affiliate-line">{c.disclosure}</p>
        <p className="fine-print">
          {c.missing} {boxingDayGuide.not_checked.join(", ")}.
        </p>

        {played.length > 0 ? (
          <details className="guide-method boxing-played">
            <summary>
              <h2>
                {c.played} ({playedDates(played, locale)})
              </h2>
            </summary>
            <ul>
              {played.map((match) => (
                <PlayedRow key={`${match.home}-${match.date_iso}`} match={match} locale={locale} />
              ))}
            </ul>
          </details>
        ) : null}

        <section aria-labelledby="boxing-travel">
          <h2 id="boxing-travel">{c.travel}</h2>
          <p className="page-lead">{c.travelLead}</p>
          <dl className="london-faq">
            {boxingDayGuide.travel.map((item) => (
              <div key={item.place.en}>
                <dt>{item.place[locale]}</dt>
                <dd>
                  {item.text[locale]}{" "}
                  <a href={item.source_url} target="_blank" rel="noopener noreferrer">
                    {c.source}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="boxing-resale">
          <h2 id="boxing-resale">{c.resale}</h2>
          <p className="boxing-resale-text">{boxingDayGuide.resale.text[locale]}</p>
          <p className="london-links">
            {boxingDayGuide.resale.sources.map((source) => (
              <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
                {source.label[locale]}
              </a>
            ))}
          </p>
        </section>

        <section aria-labelledby="boxing-faq">
          <h2 id="boxing-faq">{c.faq}</h2>
          <dl className="london-faq">
            {boxingDayGuide.faq.map((item) => (
              <div key={item.question.en}>
                <dt>{item.question[locale]}</dt>
                <dd>{item.answer[locale]}</dd>
              </div>
            ))}
          </dl>
          <Link href="/fixtures" className="ghost-btn">
            {c.more}
          </Link>
          {heroPhoto ? <PhotoCredit photo={heroPhoto} /> : null}
        </section>
      </div>
    </main>
  );
}
