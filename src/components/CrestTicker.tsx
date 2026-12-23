"use client";

import Link from "@/components/LocaleLink";
import { SafeImage } from "@/components/SafeImage";
import { useLanguage } from "@/components/LanguageProvider";
import { clubs } from "@/lib/clubs";
import { getClubMedia } from "@/lib/media";

export function CrestTicker() {
  const { copy } = useLanguage();
  return (
    <div className="crest-ticker" aria-label={copy.crestBar}>
      <div className="crest-ticker-track">
        {clubs.map((club) => {
          const media = getClubMedia(club.id);
          return (
            <Link key={club.id} href={`/clubs/${club.id}`} className="crest-ticker-item" title={club.name}>
              <SafeImage
                src={media?.crest_url ?? ""}
                alt={club.name}
                kind="crest"
                className="crest-ticker-img"
                width={24}
                height={24}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
