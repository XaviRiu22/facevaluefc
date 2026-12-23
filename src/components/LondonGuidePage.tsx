"use client";

import Link from "@/components/LocaleLink";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { p1TravelClubLink } from "@/config/affiliates";
import { formatPriceRange, formatVerifiedDate, getClub } from "@/lib/clubs";
import { londonGuide } from "@/lib/londonGuide";
import { formatFixtureDay, formatFixtureTime, getClubMedia } from "@/lib/media";
import type { Locale } from "@/lib/types";
import { useUpcomingNow } from "@/lib/useUpcomingNow";

const text = {
  en: {
    kicker: "London · January 2027",
    title: "Football in London in January, no membership needed",
    answer:
      "Yes, you can. The easiest big-stadium option is West Ham: three January home games on general sale, £30–£50 for adults. QPR, AFC Wimbledon and Bromley also sell to the public. Arsenal, Chelsea, Tottenham, Crystal Palace and Brentford sell Premier League tickets to members.",
    checked: "Checked on official club sites on",
    matches: "Matches without a membership",
    matchesLead: "London time. Being on sale does not mean seats are left, so check before you book travel.",
    general: "Open to the public",
    check: "Check sale date",
    seePrice: "Price on club site",
    adult: "adult",
    buy: "Club tickets",
    source: "Source",
    members: "Clubs that ask for a membership",
    membersLead: "For Premier League home games. A membership lets you try to buy; it does not guarantee a seat.",
    hospitality: "Official hospitality",
    guide: "Ticket guide",
    disclosure:
      "Hospitality links go to P1 Travel. FaceValueFC may earn a commission, at no extra cost to you. Hospitality costs more than a face-value ticket.",
    faq: "Quick questions",
    missing: "We could not confirm January sale rules for",
    empty: "All the matches in this guide have been played.",
    more: "See every fixture",
  },
  es: {
    kicker: "Londres · Enero de 2027",
    title: "Fútbol en Londres en enero sin ser socio",
    answer:
      "Sí se puede. La opción más fácil en un gran estadio es el West Ham: tres partidos en casa en venta general, a 30–50 £ por adulto. QPR, AFC Wimbledon y Bromley también venden al público. Arsenal, Chelsea, Tottenham, Crystal Palace y Brentford venden la Premier a socios.",
    checked: "Comprobado en las webs oficiales el",
    matches: "Partidos sin membresía",
    matchesLead: "Hora de Londres. Que esté a la venta no significa que queden entradas: míralo antes de reservar viaje.",
    general: "Abierto al público",
    check: "Mira la fecha de venta",
    seePrice: "Precio en la web del club",
    adult: "adulto",
    buy: "Entradas del club",
    source: "Fuente",
    members: "Clubes que piden membresía",
    membersLead: "Para la Premier en casa. La membresía te deja intentar comprar; no garantiza asiento.",
    hospitality: "Hospitalidad oficial",
    guide: "Guía de entradas",
    disclosure:
      "Los enlaces de hospitalidad van a P1 Travel. FaceValueFC puede ganar una comisión, sin coste extra para ti. La hospitalidad cuesta más que una entrada normal.",
    faq: "Preguntas rápidas",
    missing: "No hemos podido confirmar las reglas de enero de",
    empty: "Todos los partidos de esta guía ya se han jugado.",
    more: "Ver todos los partidos",
  },
} satisfies Record<Locale, Record<string, string>>;

export function LondonGuidePage() {
  const { locale } = useLanguage();
  const c = text[locale];
  const nowMs = useUpcomingNow();
  const heroPhoto = getClubMedia("west-ham");
  const matches = londonGuide.matches.filter((match) => Date.parse(match.date_iso) > nowMs);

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
            {c.checked} {formatVerifiedDate(londonGuide.checked, locale)}
          </p>
        </div>
      </header>

      <div className="wrap london-body">
        <section aria-labelledby="london-matches">
          <h2 id="london-matches">{c.matches}</h2>
          <p className="page-lead">{c.matchesLead}</p>
          {matches.length === 0 ? <p className="empty-state">{c.empty}</p> : null}
          <ol className="london-board">
            {matches.map((match) => {
              const day = formatFixtureDay(match.date_iso, locale, "England");
              return (
                <li key={`${match.home}-${match.date_iso}`} className="london-match">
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
                    <p className="london-price">
                      {match.price ? (
                        <>
                          {formatPriceRange(match.price, locale)} <small>{c.adult}</small>
                        </>
                      ) : (
                        <small>{c.seePrice}</small>
                      )}
                    </p>
                    <span className={`access-pill ${match.status === "general" ? "access-face_value" : "access-member_window"}`}>
                      {match.status === "general" ? c.general : c.check}
                    </span>
                    <p className="london-note">
                      {match.note[locale]}{" "}
                      <a href={match.source_url} target="_blank" rel="noopener noreferrer">
                        {c.source}
                      </a>
                    </p>
                  </div>
                  <a className="lime-btn" href={match.buy_url} target="_blank" rel="noopener noreferrer">
                    {c.buy}
                    <span className="sr-only">: {match.home}</span>
                  </a>
                </li>
              );
            })}
          </ol>
          <p className="fine-print">
            {c.missing} {londonGuide.not_checked.join(", ")}.
          </p>
        </section>

        <section aria-labelledby="london-members">
          <h2 id="london-members">{c.members}</h2>
          <p className="page-lead">{c.membersLead}</p>
          <ul className="london-members">
            {londonGuide.member_clubs.map((item) => {
              const club = item.club_id ? getClub(item.club_id) : undefined;
              const hospitality = club
                ? p1TravelClubLink(club, locale, `guide_london_january_${club.id}`)
                : null;
              return (
                <li key={item.name}>
                  <SafeImage src={item.crest} alt="" kind="crest" className="crest-lg" width={48} height={48} />
                  <div>
                    <h3>{item.name}</h3>
                    <p className="london-cost">{item.cost[locale]}</p>
                    <p>
                      {item.rule[locale]}{" "}
                      <a href={item.source_url} target="_blank" rel="noopener noreferrer">
                        {c.source}
                      </a>
                    </p>
                    {club ? (
                      <p className="london-links">
                        <Link href={`/clubs/${club.id}`}>{c.guide}</Link>
                        {hospitality ? (
                          <a href={hospitality} target="_blank" rel="sponsored noopener noreferrer">
                            {c.hospitality}
                          </a>
                        ) : null}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="fine-print affiliate-line">{c.disclosure}</p>
        </section>

        <section aria-labelledby="london-faq">
          <h2 id="london-faq">{c.faq}</h2>
          <dl className="london-faq">
            {londonGuide.faq.map((item) => (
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
