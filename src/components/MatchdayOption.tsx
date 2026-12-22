"use client";

import { useLanguage } from "@/components/LanguageProvider";

type MatchdayKind = "hospitality" | "tour" | "hotels";

const icons: Record<MatchdayKind, string> = {
  hospitality: "M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5V9a2 2 0 0 0 0 4v1.5A2.5 2.5 0 0 1 17.5 17h-11A2.5 2.5 0 0 1 4 14.5V13a2 2 0 0 0 0-4V7.5Z",
  tour: "M4 19V8.8L12 4l8 4.8V19H4Zm4-2h3v-5H8v5Zm5 0h3v-5h-3v5Z",
  hotels: "M4 19V8.5A1.5 1.5 0 0 1 5.5 7H10v4h9.5A1.5 1.5 0 0 1 21 12.5V19h-2v-2H6v2H4Zm3-8h3V9H7v2Z",
};

export function MatchdayOption({
  href,
  title,
  hint,
  kind,
}: {
  href: string;
  title: string;
  hint: string;
  kind: MatchdayKind;
}) {
  const { copy } = useLanguage();

  return (
    <a
      className={`matchday-option is-${kind}`}
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      aria-label={`${title}. ${hint}. ${copy.ctaCheck} (${copy.opensNewTab})`}
    >
      <span className="matchday-option-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
          <path d={icons[kind]} />
        </svg>
      </span>
      <span className="matchday-option-copy">
        <strong>{title}</strong>
        <em>{hint}</em>
      </span>
      <span className="matchday-option-action">
        <span>{copy.ctaCheck}</span>
        <span className="matchday-option-arrow" aria-hidden="true">
          ↗
        </span>
      </span>
    </a>
  );
}
