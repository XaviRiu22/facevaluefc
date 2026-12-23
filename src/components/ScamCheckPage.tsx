"use client";

import { ScamChecker } from "@/components/ScamChecker";
import { useLanguage } from "@/components/LanguageProvider";
import { p1TravelHubLink } from "@/config/affiliates";
import { forumPain } from "@/lib/i18n";
import { forumIntents } from "@/lib/media";
import { scamFaq } from "@/lib/scamFaq";

export function ScamCheckPage() {
  const { locale, copy } = useLanguage();
  const hospitalityHref = p1TravelHubLink(locale, "scam_check_hospitality");
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.navScam}</p>
      <h1>{copy.scamTitlePage}</h1>
      <p className="page-lead">{copy.scamLead}</p>

      <section className="p1-module is-priority scam-p1-module" aria-labelledby="scam-p1-title">
        <p className="p1-badge">{copy.p1Badge}</p>
        <h2 id="scam-p1-title">{copy.scamP1Title}</h2>
        <p className="p1-lead">{copy.scamP1Lead}</p>
        <div className="p1-compare">
          <article className="p1-compare-safe">
            <h3>{copy.scamP1SafeTitle}</h3>
            <ul>
              <li>{copy.scamP1Safe1}</li>
              <li>{copy.scamP1Safe2}</li>
              <li>{copy.scamP1Safe3}</li>
              <li>{copy.scamP1Safe4}</li>
            </ul>
          </article>
          <article className="p1-compare-risk">
            <h3>{copy.scamP1RiskTitle}</h3>
            <ul>
              <li>{copy.scamP1Risk1}</li>
              <li>{copy.scamP1Risk2}</li>
              <li>{copy.scamP1Risk3}</li>
              <li>{copy.scamP1Risk4}</li>
            </ul>
          </article>
        </div>
        <a className="p1-cta" href={hospitalityHref} target="_blank" rel="sponsored noopener noreferrer">
          {copy.p1Cta}
        </a>
        <p className="fine-print affiliate-line">{copy.p1Disclosure}</p>
      </section>

      <ScamChecker />

      <section className="intent-grid">
        {forumIntents.map((intent) => (
          <article key={intent.id} className="intent-card">
            <p className="eyebrow">#{intent.rank}</p>
            <h2>{locale === "es" ? intent.query_pattern_es : intent.query_pattern_en}</h2>
            <p>{forumPain(locale, intent.id, intent.real_user_pain)}</p>
            <p className="fine-print">
              {copy.observedIn}: {intent.observed_in.join(", ")}
            </p>
          </article>
        ))}
      </section>

      <section>
        <h2>{copy.officialVsPartner}</h2>
        <div className="compare-grid">
          <article>
            <h3>{copy.officialBox}</h3>
            <p>{copy.officialBoxBody}</p>
          </article>
          <article>
            <h3>{copy.partnerBox}</h3>
            <p>{copy.partnerBoxBody}</p>
          </article>
          <article>
            <h3>{copy.toutBox}</h3>
            <p>{copy.toutBoxBody}</p>
          </article>
        </div>
      </section>

      <section>
        <h2>{copy.scamFaqTitle}</h2>
        <div className="compare-grid">
          {scamFaq.map((item) => (
            <article key={item.question.en}>
              <h3>{item.question[locale]}</h3>
              <p>
                {item.answer[locale]}{" "}
                <a href={item.source_url} target="_blank" rel="noopener noreferrer">
                  {copy.sourceLabel}
                </a>
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
