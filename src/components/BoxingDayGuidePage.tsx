"use client";

import Link from "next/link";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { boxingDayGuide, type BoxingDayMatch, type BoxingDayStatus } from "@/lib/boxingDayGuide";
import { formatPriceRange, formatVerifiedDate } from "@/lib/clubs";
import { formatFixtureDay, formatFixtureTime, getClubMedia } from "@/lib/media";
import type { Locale } from "@/lib/types";
import { useUpcomingNow } from "@/lib/useUpcomingNow";

const text = {
  en: {
    kicker: "England and Scotland · 26–30 December 2026",
    title: "Boxing Day football tickets",
    answer:
      "Most Premier League games are members only or sold out. On 23 December, two Boxing Day games were on general sale: West Ham v Norwich (£30–£50) and Ipswich v Brentford (£43). In Edinburgh, Hibernian v St Mirren on 30 December costs £10. Very few trains run on 26 December.",
    checked: "Checked on official sites on",
    general: "On general sale",
    generalLead: "No membership needed. Being on sale does not mean seats are left, so check before you book travel.",
    restricted: "Members or past buyers",
    restrictedLead: "You need a membership or an earlier purchase from the club.",
    sold_out: "Sold out",
    sold_outLead: "The club has no tickets left. Some clubs resell season-ticket holders' seats on an official exchange.",
    empty: "All the matches in this section have been played.",
    seePrice: "Price on club site",
    adult: "adult",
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
    kicker: "Inglaterra y Escocia · 26–30 de diciembre de 2026",
    title: "Entradas de fútbol para el Boxing Day",
    answer:
      "Casi toda la Premier es solo para socios o está agotada. El 23 de diciembre había dos partidos del Boxing Day en venta general: West Ham - Norwich (30–50 £) e Ipswich - Brentford (43 £). En Edimburgo, Hibernian - St Mirren del 30 de diciembre cuesta 10 £. El 26 de diciembre hay muy pocos trenes.",
    checked: "Comprobado en webs oficiales el",
    general: "En venta general",
    generalLead: "Sin ser socio. Que esté a la venta no significa que queden entradas: míralo antes de reservar viaje.",
    restricted: "Socios o antiguos compradores",
    restrictedLead: "Necesitas ser socio o haber comprado antes en el club.",
    sold_out: "Agotados",
    sold_outLead: "Al club no le quedan entradas. Algunos clubes revenden asientos de abonados en su reventa oficial.",
    empty: "Todos los partidos de esta sección ya se han jugado.",
    seePrice: "Precio en la web del club",
    adult: "adulto",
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
  return (
    <li className="london-match">
      <time className="london-date" dateTime={match.date_iso}>
        <strong>{day.day}</strong>
        <span>{day.weekday}</span>
        <span>{formatFixtureTime(match, locale, "England").replace(" GMT", "")}</span>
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
      </div>
      <a className={onSale ? "lime-btn" : "ghost-btn"} href={match.buy_url} target="_blank" rel="noopener noreferrer">
        {onSale ? c.buy : c.details}
        <span className="sr-only">: {match.home}</span>
      </a>
    </li>
  );
}

export function BoxingDayGuidePage() {
  const { locale } = useLanguage();
  const c = text[locale];
  const nowMs = useUpcomingNow();
  const heroPhoto = getClubMedia("west-ham");
  const upcoming = boxingDayGuide.matches.filter((match) => Date.parse(match.date_iso) > nowMs);

  return (
    <main id="content" className="london-guide">
      <header className="london-hero">
        <SafeImage src="/stadiums/west-ham-1280.webp" alt="London Stadium" className="hero-img" eager width={1280} height={720} />
        <div className="hero-overlay" />
        <div className="wrap london-hero-copy">
          <p className="eyebrow">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p className="london-answer">{c.answer}</p>
          <p className="london-checked">
            {c.checked} {formatVerifiedDate(boxingDayGuide.checked, locale)}
          </p>
        </div>
      </header>

      <div className="wrap london-body">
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
        <p className="fine-print">
          {c.missing} {boxingDayGuide.not_checked.join(", ")}.
        </p>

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
