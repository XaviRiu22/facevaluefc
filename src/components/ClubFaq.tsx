"use client";

import { useLanguage } from "@/components/LanguageProvider";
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
          <article key={item.question} className="club-faq-item">
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
