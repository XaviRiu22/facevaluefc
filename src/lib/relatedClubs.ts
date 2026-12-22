import { clubs } from "@/lib/clubs";
import type { Club } from "@/lib/types";

export type RelatedClubGroups = {
  city: Club[];
  country: Club[];
  league: Club[];
};

export function relatedClubGroups(club: Club): RelatedClubGroups {
  const others = clubs.filter((item) => item.id !== club.id);
  const city = others.filter((item) => item.city === club.city);
  const cityIds = new Set(city.map((item) => item.id));
  const country = others.filter((item) => item.country === club.country && !cityIds.has(item.id));
  const countryIds = new Set([...cityIds, ...country.map((item) => item.id)]);
  const league = others.filter((item) => item.league === club.league && !countryIds.has(item.id));
  return { city, country, league };
}
