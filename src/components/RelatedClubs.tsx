"use client";

import Link from "@/components/LocaleLink";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { cityLabel, countryLabel } from "@/lib/clubs";
import { getClubMedia } from "@/lib/media";
import { relatedClubGroups } from "@/lib/relatedClubs";
import type { Club } from "@/lib/types";

function ClubChips({ clubs }: { clubs: Club[] }) {
  return (
    <div className="related-row">
      {clubs.map((item) => {
        const media = getClubMedia(item.id);
        return (
          <Link key={item.id} href={`/clubs/${item.id}`} className="related-chip">
            <SafeImage src={media?.crest_url ?? ""} alt="" kind="crest" className="crest-sm" width={22} height={22} />
            {item.name}
          </Link>
        );
      })}
    </div>
  );
}

export function RelatedClubs({ club }: { club: Club }) {
  const { locale, copy } = useLanguage();
  const groups = relatedClubGroups(club);
  if (groups.city.length + groups.country.length + groups.league.length === 0) return null;

  return (
    <section className="related-clubs">
      <h2>{copy.relatedClubsTitle}</h2>
      {groups.city.length > 0 ? (
        <div className="related-group">
          <h3>{copy.relatedCity.replace("{place}", cityLabel(club.city, locale))}</h3>
          <ClubChips clubs={groups.city} />
        </div>
      ) : null}
      {groups.country.length > 0 ? (
        <div className="related-group">
          <h3>{copy.relatedCountry.replace("{place}", countryLabel(club.country, locale))}</h3>
          <ClubChips clubs={groups.country} />
        </div>
      ) : null}
      {groups.league.length > 0 ? (
        <div className="related-group">
          <h3>{copy.relatedLeague.replace("{place}", club.league)}</h3>
          <ClubChips clubs={groups.league} />
        </div>
      ) : null}
    </section>
  );
}
