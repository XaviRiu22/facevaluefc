"use client";

import Link from "@/components/LocaleLink";
import { PhotoCredit } from "@/components/PhotoCredit";
import { Fragment } from "react";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { p1TravelClubLink } from "@/config/affiliates";
import { formatVerifiedDate, getClub } from "@/lib/clubs";
import { getClubMedia } from "@/lib/media";
import { premierLeagueGuide, type PremierLeagueAccess } from "@/lib/premierLeagueGuide";
import type { Locale } from "@/lib/types";

const text = {
  en: {
    kicker: "Season 2026/27",
    title: "Premier League tickets without a membership",
    answer:
      "Yes, at some clubs. Nottingham Forest, Fulham, Brighton, Sunderland, Aston Villa, Ipswich Town and Everton have put at least one home game on general sale this season. On 23 December, Forest had two January games open to everyone.",
    checked: "Checked on official club sites on",
    checkedShort: "Checked",
    general: "Sometimes open to everyone",
    generalLead: "Members still buy first. General sale depends on the match and on seats being left.",
    history: "Members or past buyers",
    historyLead: "Hard for a first visit: you need a membership, or an earlier ticket from the club.",
    members: "Members only",
    membersLead: "We found no general sale for league games here. Joining lets you try for a ticket, but does not guarantee one.",
    noCost: "Membership price not confirmed",
    source: "Source",
    guide: "Ticket guide",
    hospitality: "Official hospitality",
    disclosure:
      "Hospitality links go to P1 Travel, an authorised seller. We may earn a commission if you book, at no extra cost to you.",
    missing: "We could not open these ticket pages. Check them yourself:",
    faq: "Quick questions",
    method: "How we checked this",
    methodText:
      "We read each club's own ticket or membership page and link to it next to the rule. If a club site did not confirm a price, we say so instead of estimating it. Rules can change from one match to the next.",
    about: "About FaceValueFC",
    boxing: "Boxing Day tickets",
    london: "London in January",
  },
  es: {
    kicker: "Temporada 2026/27",
    title: "Entradas de la Premier League sin ser socio",
    answer:
      "Sí, en algunos clubes. Nottingham Forest, Fulham, Brighton, Sunderland, Aston Villa, Ipswich Town y Everton han sacado al menos un partido en casa a venta general esta temporada. El 23 de diciembre, el Forest tenía dos partidos de enero abiertos a todos.",
    checked: "Comprobado en las webs oficiales de los clubes el",
    checkedShort: "Comprobado el",
    general: "A veces, abierto a todos",
    generalLead: "Los socios compran antes. La venta general depende del partido y de que queden asientos.",
    history: "Socios o antiguos compradores",
    historyLead: "Difícil en una primera visita: hay que ser socio o haber comprado antes en el club.",
    members: "Solo socios",
    membersLead: "No hemos encontrado venta general de liga en estos clubes. Hacerte socio te deja intentarlo, pero no garantiza una entrada.",
    noCost: "Precio de socio sin confirmar",
    source: "Fuente",
    guide: "Guía de entradas",
    hospitality: "Hospitalidad oficial",
    disclosure:
      "Los enlaces de hospitalidad llevan a P1 Travel, vendedor autorizado. Podemos cobrar una comisión si reservas, sin coste extra para ti.",
    missing: "No hemos podido abrir estas páginas de entradas. Míralas tú:",
    faq: "Preguntas rápidas",
    method: "Cómo lo hemos comprobado",
    methodText:
      "Leemos la página de entradas o de socios de cada club y la enlazamos junto a la norma. Si la web del club no confirma un precio, lo decimos en vez de calcularlo. Las normas pueden cambiar de un partido a otro.",
    about: "Sobre FaceValueFC",
    boxing: "Entradas Boxing Day",
    london: "Londres en enero",
  },
} satisfies Record<Locale, Record<string, string>>;

const groups: PremierLeagueAccess[] = ["general", "history", "members"];

export function PremierLeagueGuidePage() {
  const { locale } = useLanguage();
  const c = text[locale];
  const heroPhoto = getClubMedia("aston-villa");

  return (
    <main id="content" className="london-guide">
      <header className="london-hero">
        <SafeImage src={heroPhoto?.stadium_photo_url ?? ""} alt="Villa Park" className="hero-img" eager width={1280} height={720} />
        <div className="hero-overlay" />
        <div className="wrap london-hero-copy">
          <p className="eyebrow">{c.kicker}</p>
          <h1>{c.title}</h1>
          <p className="london-answer">{c.answer}</p>
          <p className="london-checked">
            {c.checked} {formatVerifiedDate(premierLeagueGuide.checked, locale)}
          </p>
        </div>
      </header>

      <div className="wrap london-body">
        {groups.map((group) => (
          <section key={group} aria-labelledby={`pl-${group}`}>
            <h2 id={`pl-${group}`}>{c[group]}</h2>
            <p className="page-lead">{c[`${group}Lead`]}</p>
            <ul className="london-members">
              {premierLeagueGuide.clubs
                .filter((club) => club.group === group)
                .map((club) => {
                  const guide = club.club_id ? getClub(club.club_id) : undefined;
                  const hospitality = guide
                    ? p1TravelClubLink(guide, locale, `guide_premier_league_${guide.id}`)
                    : null;
                  return (
                    <li key={club.name}>
                      <SafeImage src={club.crest} alt="" kind="crest" className="crest-lg" width={48} height={48} />
                      <div>
                        <h3>{club.name}</h3>
                        <p className="london-cost">{club.cost ? club.cost[locale] : c.noCost}</p>
                        <p>{club.rule[locale]}</p>
                        <p className="london-links">
                          <a href={club.source_url} target="_blank" rel="noopener noreferrer">
                            {c.source}
                            <span className="sr-only">: {club.name}</span>
                          </a>
                          {club.club_id ? (
                            <Link href={`/clubs/${club.club_id}`}>
                              {c.guide}
                              <span className="sr-only">: {club.name}</span>
                            </Link>
                          ) : null}
                          {hospitality ? (
                            <a href={hospitality} target="_blank" rel="sponsored noopener noreferrer">
                              {c.hospitality}
                              <span className="sr-only">: {club.name}</span>
                            </a>
                          ) : null}
                        </p>
                        {club.checked ? (
                          <p>
                            {c.checkedShort} {formatVerifiedDate(club.checked, locale)}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
        <p className="fine-print affiliate-line">{c.disclosure}</p>
        <p className="fine-print">
          {c.missing}{" "}
          {premierLeagueGuide.not_checked.map((club, index) => (
            <Fragment key={club.name}>
              {index > 0 ? ", " : null}
              <a href={club.url} target="_blank" rel="noopener noreferrer">
                {club.name}
              </a>
            </Fragment>
          ))}
          .
        </p>

        <section aria-labelledby="pl-faq">
          <h2 id="pl-faq">{c.faq}</h2>
          <dl className="london-faq">
            {premierLeagueGuide.faq.map((item) => (
              <div key={item.question.en}>
                <dt>{item.question[locale]}</dt>
                <dd>{item.answer[locale]}</dd>
              </div>
            ))}
          </dl>
          <details className="guide-method">
            <summary>{c.method}</summary>
            <p>{c.methodText}</p>
          </details>
          <p className="london-links">
            <Link href="/guides/boxing-day-football-tickets">{c.boxing}</Link>
            <Link href="/guides/football-in-london-january">{c.london}</Link>
            <Link href="/about">{c.about}</Link>
          </p>
          {heroPhoto ? <PhotoCredit photo={heroPhoto} /> : null}
        </section>
      </div>
    </main>
  );
}
