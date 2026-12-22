import { getClub, isPriceVerified, priceForTier } from "@/lib/clubs";
import type { Fixture } from "@/lib/media";
import type { Club, Locale, MatchTier, OddsLevel } from "@/lib/types";

export type AccessStatus = "sold_out" | "face_value" | "member_window" | "hospitality";

export type FixtureVerdict = {
  club: Club;
  tier: MatchTier;
  odds: OddsLevel;
  access: AccessStatus;
  reason: string;
  price: string;
  priceVerified: boolean;
  saleWindow: string;
  membershipNote: string;
  idNote: string;
  sittingAdvice: string;
  warnings: string[];
};

export function accessStatus(club: Club, fixture: Pick<Fixture, "match_tier" | "sold_out">): AccessStatus {
  if (fixture.sold_out) return "sold_out";
  const level = club.tourist_odds[fixture.match_tier].level;
  if (level === "very_hard") return "hospitality";
  if (level === "hard" || club.membership_required.required) return "member_window";
  return "face_value";
}

export function sittingAdvice(club: Club, locale: Locale): string {
  const groupWarnings = club.scam_and_gotcha_warnings
    .map((warning) => warning[locale])
    .filter((text) =>
      /member|socio|together|pair|group|seat|asiento|juntos|membership|carnet|account|cuenta/i.test(text),
    );
  const neutral = club.best_neutral_sections[locale];
  if (locale === "es") {
    return [
      `Zona neutral recomendada: ${neutral}`,
      groupWarnings[0] ??
        "Compra en el portal oficial o en un colaborador autorizado para pedir asientos juntos; no uses reventa no autorizada.",
    ].join(" ");
  }
  return [
    `Recommended neutral section: ${neutral}`,
    groupWarnings[0] ??
      "Buy on the official portal or an authorized partner if you need seats together; skip unauthorized resale.",
  ].join(" ");
}

export function buildVerdict(fixture: Fixture, locale: Locale): FixtureVerdict | null {
  const club = getClub(fixture.home_club_id);
  if (!club) return null;
  const tier = fixture.match_tier;
  return {
    club,
    tier,
    odds: club.tourist_odds[tier].level,
    access: accessStatus(club, fixture),
    reason: club.tourist_odds[tier].reason[locale],
    price: fixture.face_value ?? priceForTier(club, tier),
    priceVerified: Boolean(fixture.face_value) || isPriceVerified(club, tier),
    saleWindow: club.general_sale_window[locale],
    membershipNote: club.membership_required.note[locale],
    idNote: club.id_check_strictness.note[locale],
    sittingAdvice: sittingAdvice(club, locale),
    warnings: club.scam_and_gotcha_warnings.map((warning) => warning[locale]),
  };
}
