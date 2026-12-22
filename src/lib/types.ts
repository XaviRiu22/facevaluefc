export type Locale = "en" | "es";

export type Localized = {
  en: string;
  es: string;
};

export type OddsLevel = "easy" | "moderate" | "hard" | "very_hard";
export type IdCheckLevel = "standard" | "moderate" | "strict";
export type MatchTier = "normal_league" | "big_derby" | "ucl_knockout";
export type BuyerType = "tourist" | "member";

export type Club = {
  id: string;
  name: string;
  league: string;
  country: string;
  city: string;
  stadium: string;
  capacity: number;
  official_ticket_url: string;
  membership_required: {
    required: boolean;
    annual_cost_approx: Localized | null;
    note: Localized;
  };
  general_sale_window: Localized;
  id_check_strictness: {
    level: IdCheckLevel;
    note: Localized;
  };
  face_value_range: {
    normal_match: string;
    big_match: string;
    european_match?: string;
  };
  /** Ranges read on an official club page. Anything else is shown as a guide price. */
  verified_prices?: Array<keyof Club["face_value_range"]>;
  tourist_odds: Record<
    MatchTier,
    {
      level: OddsLevel;
      reason: Localized;
    }
  >;
  best_neutral_sections: Localized;
  scam_and_gotcha_warnings: Localized[];
  transit_to_stadium: Localized;
  pre_match_area: Localized;
  has_stadium_tour: {
    available: boolean;
    tour_name: Localized;
  };
  p1_travel_partner: boolean;
  p1_travel_page?: "organizer" | "league";
  p1_travel_url?: string;
  p1_travel_url_es?: string;
  p1_travel_note?: string;
  p1_travel_verified?: string;
  last_verified: string;
};

export type ClubsDataset = {
  schema_version: string;
  season: string;
  last_verified: string;
  total_clubs: number;
  clubs: Club[];
};
