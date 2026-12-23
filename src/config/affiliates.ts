/**
 * Affiliate and partner link builders.
 * Club ticket portals always use the verified official_ticket_url from clubs.json.
 * P1 Travel destinations come from verified club and fixture URLs.
 */

import p1EventsDataset from "@/data/p1-travel-events.json";
import type { Club, Locale } from "@/lib/types";
import type { Fixture } from "@/lib/media";

export const P1_TRAVEL_CAMREF = "1100l6BcuN";
export const P1_TRAVEL_TRACKING_BASE = `https://p1travel.prf.hn/click/camref:${P1_TRAVEL_CAMREF}`;
export const P1_TRAVEL_HUB = {
  en: "https://www.p1travel.com/en/football",
  es: "https://www.p1travel.com/es",
} as const;

export const affiliateConfig = {
  p1Travel: {
    origin: "https://www.p1travel.com",
    camref: P1_TRAVEL_CAMREF,
    trackingBase: P1_TRAVEL_TRACKING_BASE,
    footballHub: P1_TRAVEL_HUB,
  },
  getYourGuide: {
    origin: "https://www.getyourguide.com",
    partnerId: "X0OJ6EH",
    tracking: {
      utmSource: "facevaluefc",
      utmMedium: "referral",
      utmCampaign: "stadium-tour",
    },
  },
  booking: {
    origin: "https://www.booking.com",
    /** No Booking.com partner ID yet. Travelpayouts Drive can convert plain links once Booking.com is connected there. */
    aid: undefined as string | undefined,
    tracking: {
      label: "facevaluefc-hotels",
    },
  },
  travelpayoutsMarker: "826328",
  travelpayoutsTrs: "621311",
} as const;

type P1EventRecord = {
  en: string;
  es: string;
  start_date: string;
  verified: string;
};

const p1Events = p1EventsDataset.events as Record<string, P1EventRecord>;

function withQuery(url: string, params: Record<string, string | undefined>): string {
  const next = new URL(url);
  for (const [key, value] of Object.entries(params)) {
    if (value) next.searchParams.set(key, value);
  }
  return next.toString();
}

export function officialTicketUrl(club: Club): string {
  return club.official_ticket_url;
}

export function sanitizeP1Adref(adref: string): string {
  const cleaned = adref
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!cleaned) {
    throw new Error("P1 Travel adref must contain letters, numbers, or underscores.");
  }
  return cleaned;
}

export function slugToAdrefPart(value: string): string {
  return sanitizeP1Adref(value);
}

export function fixtureAdrefDate(fixture: Fixture): string {
  return (fixture.adref_date ?? fixture.date_iso.slice(0, 10)).replace(/-/g, "");
}

export function fixtureAdref(
  placement: "home" | "fixture" | "club" | "trip",
  fixture: Fixture,
  suffix?: string,
): string {
  const home = slugToAdrefPart(fixture.home_club_id);
  const away = slugToAdrefPart(fixture.away_team);
  const date = fixtureAdrefDate(fixture);
  const base = `${placement}_${home}_${away}_${date}`;
  return suffix ? `${base}_${slugToAdrefPart(suffix)}` : base;
}

/** Spanish pages get their own adref, so each placement stays unique. English adrefs never change. */
function localeAdref(adref: string, locale: Locale): string {
  return locale === "es" ? `${adref}_es` : adref;
}

/**
 * Build a Partnerize click URL for P1 Travel.
 * Every live placement must pass a unique adref.
 */
export function buildP1TravelLink(destinationUrl: string, adref: string): string {
  const destination = destinationUrl.trim();
  if (!destination.startsWith("https://www.p1travel.com/")) {
    throw new Error(`P1 Travel destination must be a verified p1travel.com URL: ${destinationUrl}`);
  }
  const cleanAdref = sanitizeP1Adref(adref);
  return `${P1_TRAVEL_TRACKING_BASE}/ar:${cleanAdref}/destination:${encodeURIComponent(destination)}`;
}

export function p1TravelClubDestination(club: Club, locale: Locale): string | null {
  if (!club.p1_travel_partner) return null;
  if (locale === "es" && club.p1_travel_url_es) return club.p1_travel_url_es;
  return club.p1_travel_url ?? null;
}

/** True when P1 Travel has a page for this exact match, not just for the club. */
export function hasP1TravelEvent(fixture: Fixture): boolean {
  return fixture.id in p1Events;
}

export function p1TravelFixtureDestination(fixture: Fixture, club: Club, locale: Locale): string | null {
  const event = p1Events[fixture.id];
  if (event) return locale === "es" ? event.es : event.en;
  return p1TravelClubDestination(club, locale);
}

export function p1TravelHubDestination(locale: Locale): string {
  return locale === "es" ? P1_TRAVEL_HUB.es : P1_TRAVEL_HUB.en;
}

export function p1TravelClubLink(club: Club, locale: Locale, adref: string): string | null {
  const destination = p1TravelClubDestination(club, locale);
  return destination ? buildP1TravelLink(destination, localeAdref(adref, locale)) : null;
}

export function p1TravelFixtureLink(
  fixture: Fixture,
  club: Club,
  locale: Locale,
  adref: string,
): string | null {
  const destination = p1TravelFixtureDestination(fixture, club, locale);
  return destination ? buildP1TravelLink(destination, localeAdref(adref, locale)) : null;
}

export function p1TravelHubLink(locale: Locale, adref: string): string {
  return buildP1TravelLink(p1TravelHubDestination(locale), localeAdref(adref, locale));
}

/** @deprecated Use p1TravelClubLink with a unique adref. */
export function p1TravelUrl(club: Club, locale: Locale, adref = `club_${club.id}_legacy`): string | null {
  return p1TravelClubLink(club, locale, adref);
}

export function stadiumTourUrl(club: Club, locale: Locale): string | null {
  if (!club.has_stadium_tour.available) return null;
  const query = `${club.has_stadium_tour.tour_name[locale]} ${club.stadium} ${club.city}`;
  const { getYourGuide } = affiliateConfig;
  return withQuery(`${getYourGuide.origin}/s/`, {
    q: query,
    partner_id: getYourGuide.partnerId,
    utm_source: getYourGuide.tracking.utmSource,
    utm_medium: getYourGuide.tracking.utmMedium,
    utm_campaign: getYourGuide.tracking.utmCampaign,
    lang: locale === "es" ? "es" : "en",
  });
}

export const travelpayoutsDriveScript = `(function () {
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab","2");
  script.src = 'https://emrldtp.com/NjIxMzEx.js?t=${affiliateConfig.travelpayoutsTrs}';
  document.head.appendChild(script);
})();`;

export function hotelsNearStadiumUrl(club: Club, locale: Locale): string {
  const { booking } = affiliateConfig;
  return withQuery(`${booking.origin}/searchresults.html`, {
    ss: `${club.stadium}, ${club.city}`,
    aid: booking.aid,
    label: booking.tracking.label,
    lang: locale === "es" ? "es" : "en-gb",
    selected_currency: club.country === "England" || club.country === "Scotland" ? "GBP" : "EUR",
    group_adults: "2",
    no_rooms: "1",
    group_children: "0",
  });
}
