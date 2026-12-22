"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { Fold } from "@/components/Fold";
import { clubFaqItems } from "@/lib/clubFaq";
import type { Club } from "@/lib/types";

export function ClubFaq({ club }: { club: Club }) {
  const { locale, copy } = useLanguage();
  const items = clubFaqItems(club, locale);

  return (
    <section className="club-faq" aria-labelledby={`faq-${club.id}`}>
      <h2 id={`faq-${club.id}`}>{copy.faqTitle}</h2>
      <div className="club-faq-list">
        {items.map((item) => (
          <Fold key={item.question} as="article" level="h3" title={item.question} className="club-faq-item">
            <p>{item.answer}</p>
          </Fold>
        ))}
      </div>
    </section>
  );
}
