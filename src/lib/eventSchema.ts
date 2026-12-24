import { cityLabel, isPriceVerified, priceCurrency, priceForTier } from "@/lib/clubs";
import { getClubMedia, type Fixture } from "@/lib/media";
import { localizedUrl, parsePriceRange } from "@/lib/seo";
import { site } from "@/lib/site";
import type { Club, Locale } from "@/lib/types";

const COUNTRY_ISO: Record<string, string> = {
  England: "GB",
  Scotland: "GB",
  Spain: "ES",
  Italy: "IT",
  Germany: "DE",
  France: "FR",
  Netherlands: "NL",
  Portugal: "PT",
};

// Search engines expect every offer to state its availability. A confirmed sell-out is the only
// status we verify and show per match, so any other fixture gets no offer instead of a guessed one.
function officialOffers(club: Club, fixture: Fixture): Record<string, unknown> | undefined {
  if (!fixture.sold_out) return undefined;
  if (!fixture.face_value && !isPriceVerified(club, fixture.match_tier)) return undefined;
  const rangeText = fixture.face_value ?? priceForTier(club, fixture.match_tier);
  const range = parsePriceRange(rangeText);
  if (!range.lowPrice || !range.highPrice) return undefined;
  return {
    "@type": "AggregateOffer",
    url: club.official_ticket_url,
    priceCurrency: priceCurrency(club),
    lowPrice: range.lowPrice,
    highPrice: range.highPrice,
    availability: "https://schema.org/SoldOut",
  };
}

export function sportsEventJsonLd(
  fixture: Fixture,
  club: Club | undefined,
  options?: { includeContext?: boolean; locale?: Locale },
): Record<string, unknown> {
  const locale = options?.locale ?? "en";
  const clubUrl = localizedUrl(`/clubs/${fixture.home_club_id}/`, locale);
  const media = getClubMedia(fixture.home_club_id);
  const country = club?.country;
  const offers = club ? officialOffers(club, fixture) : undefined;
  const description = locale === "es"
    ? `${fixture.home_team} - ${fixture.away_team} en ${fixture.stadium}, ${cityLabel(fixture.city, locale)}. Guía de entradas a precio oficial para este partido de ${fixture.competition}.`
    : `${fixture.home_team} vs ${fixture.away_team} at ${fixture.stadium} in ${fixture.city}. Official face-value ticket guide for this ${fixture.competition} fixture.`;

  const event: Record<string, unknown> = {
    "@type": "SportsEvent",
    name: `${fixture.home_team} vs ${fixture.away_team}`,
    description,
    startDate: fixture.time_tbc ? fixture.date_iso.slice(0, 10) : fixture.date_iso,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    sport: "Soccer",
    url: clubUrl,
    image: media ? `${site.url}${media.stadium_photo_url}` : undefined,
    location: {
      "@type": "StadiumOrArena",
      name: fixture.stadium,
      address: {
        "@type": "PostalAddress",
        addressLocality: fixture.city,
        addressCountry: country ? (COUNTRY_ISO[country] ?? country) : undefined,
      },
    },
    homeTeam: { "@type": "SportsTeam", name: fixture.home_team },
    awayTeam: { "@type": "SportsTeam", name: fixture.away_team },
    performer: [
      { "@type": "SportsTeam", name: fixture.home_team },
      { "@type": "SportsTeam", name: fixture.away_team },
    ],
    organizer: {
      "@type": "SportsOrganization",
      name: fixture.home_team,
      url: club?.official_ticket_url ?? clubUrl,
    },
  };

  if (offers) event.offers = offers;
  if (!event.image) delete event.image;
  if (options?.includeContext === false) return event;
  return { "@context": "https://schema.org", ...event };
}
