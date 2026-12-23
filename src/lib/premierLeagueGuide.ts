import guideData from "@/data/guide-premier-league.json";
import type { Localized } from "@/lib/types";

/** Who can buy a home league ticket: the public (some games), members or past buyers, or members only. */
export type PremierLeagueAccess = "general" | "history" | "members";

export type PremierLeagueClub = {
  name: string;
  crest: string;
  club_id?: string;
  group: PremierLeagueAccess;
  /** Adult membership cost, only when read on the club site. */
  cost: Localized | null;
  rule: Localized;
  source_url: string;
  /** Set when this club was read on a different day from the rest of the guide. */
  checked?: string;
};

export type PremierLeagueGuide = {
  slug: string;
  checked: string;
  clubs: PremierLeagueClub[];
  faq: Array<{ question: Localized; answer: Localized }>;
  /** Clubs whose site we could not open, with the official page to check. */
  not_checked: Array<{ name: string; url: string }>;
};

export const premierLeagueGuide = guideData as PremierLeagueGuide;
export const premierLeagueGuidePath = `/guides/${premierLeagueGuide.slug}`;
export const premierLeagueGuideTitle: Localized = {
  en: "Premier League tickets without a membership: 18 clubs checked",
  es: "Entradas de la Premier League sin ser socio: 18 clubes revisados",
};
export const premierLeagueGuideClubIds = new Set(
  premierLeagueGuide.clubs.flatMap((club) => (club.club_id ? [club.club_id] : [])),
);
