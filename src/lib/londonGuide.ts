import guideData from "@/data/guide-london-january.json";
import type { Localized } from "@/lib/types";

export type GuideMatch = {
  date_iso: string;
  home: string;
  home_crest: string;
  away: string;
  away_crest: string;
  venue: string;
  competition: string;
  /** "general": sold to the public per the club. "check": no membership rule found, sale date not confirmed. */
  status: "general" | "check";
  price: string | null;
  note: Localized;
  buy_url: string;
  source_url: string;
};

export type GuideMemberClub = {
  name: string;
  crest: string;
  club_id?: string;
  cost: Localized;
  rule: Localized;
  source_url: string;
};

export type LondonGuide = {
  slug: string;
  checked: string;
  matches: GuideMatch[];
  member_clubs: GuideMemberClub[];
  faq: Array<{ question: Localized; answer: Localized }>;
  not_checked: string[];
};

export const londonGuide = guideData as LondonGuide;
export const londonGuidePath = `/guides/${londonGuide.slug}`;
export const londonGuideTitle: Localized = {
  en: "Football in London in January 2027 without a membership",
  es: "Fútbol en Londres en enero de 2027 sin ser socio",
};
