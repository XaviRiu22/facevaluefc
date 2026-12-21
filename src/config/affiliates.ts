/**
 * Affiliate and partner link builders.
 * Swap the tracking IDs below when live affiliate accounts are issued.
 * Club ticket portals always use the verified official_ticket_url from clubs.json.
 */

import type { Club, Locale } from "@/lib/types";

export const affiliateConfig = {
  p1Travel: {
    origin: "https://www.p1travel.com",
    /** Placeholder partner / campaign IDs — replace with live values. */
    tracking: {
      utmSource: "facevaluefc",
      utmMedium: "referral",
      utmCampaign: "authorized-package",
      partnerId: "",
    },
    /**
     * Live-checked P1 Travel organizer slugs (Dec 2026).
     * Keys match clubs.json ids. Inter uses fc-internazionale-milano.
     */
    organizerSlugs: {
      "real-madrid": "real-madrid",
      "fc-barcelona": "fc-barcelona",
      "atletico-madrid": "atletico-madrid",
      "sevilla-fc": "sevilla",
      "real-betis": "real-betis",
      "athletic-club": "athletic-bilbao",
      "valencia-cf": "valencia",
      "real-sociedad": "real-sociedad",
      arsenal: "arsenal",
      liverpool: "liverpool",
      "manchester-city": "manchester-city",
      "manchester-united": "manchester-united",
      chelsea: "chelsea",
      "tottenham-hotspur": "tottenham-hotspur",
      "newcastle-united": "newcastle-united",
      "aston-villa": "aston-villa",
      "ac-milan": "ac-milan",
      "inter-milan": "fc-internazionale-milano",
      juventus: "juventus",
      "as-roma": "as-roma",
      napoli: "napoli",
      "bayern-munich": "fc-bayern-munich",
      "borussia-dortmund": "borussia-dortmund",
      psg: "paris-saint-germain",
      ajax: "ajax",
      "leeds-united": "leeds-united",
      celtic: "celtic",
      rangers: "rangers",
      "west-ham": "west-ham-united",
    } as Record<string, string>,
    footballHub: {
      en: "https://www.p1travel.com/en/football",
      es: "https://www.p1travel.com/es",
    },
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
    /** Placeholder — replace with the live Booking.com aid. */
    aid: "FACEVALUEFC",
    tracking: {
      label: "facevaluefc-hotels",
    },
  },
  travelpayoutsMarker: "826328",
  travelpayoutsTrs: "621311",
} as const;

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

export function p1TravelUrl(club: Club, locale: Locale): string | null {
  if (!club.p1_travel_partner) return null;
  const slug = affiliateConfig.p1Travel.organizerSlugs[club.id];
  const pathLocale = locale === "es" ? "es" : "en";
  const base = slug
    ? `${affiliateConfig.p1Travel.origin}/${pathLocale}/organizer/${slug}`
    : affiliateConfig.p1Travel.footballHub[pathLocale];
  const { tracking } = affiliateConfig.p1Travel;
  return withQuery(base, {
    utm_source: tracking.utmSource,
    utm_medium: tracking.utmMedium,
    utm_campaign: tracking.utmCampaign,
    partner_id: tracking.partnerId || undefined,
  });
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
