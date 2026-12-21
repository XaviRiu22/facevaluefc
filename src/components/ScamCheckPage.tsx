"use client";

import { ScamChecker } from "@/components/ScamChecker";
import { useLanguage } from "@/components/LanguageProvider";
import { forumPain } from "@/lib/i18n";
import { forumIntents } from "@/lib/media";

export function ScamCheckPage() {
  const { locale, copy } = useLanguage();
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.navScam}</p>
      <h1>{copy.scamTitlePage}</h1>
      <p className="page-lead">{copy.scamLead}</p>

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
    </main>
  );
}
