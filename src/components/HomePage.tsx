"use client";

import Link from "@/components/LocaleLink";
import { useEffect, useState } from "react";
import { ClubDirectory } from "@/components/ClubDirectory";
import { FixtureExplorer } from "@/components/FixtureExplorer";
import { HomePaths } from "@/components/HomePaths";
import { PhotoCredit } from "@/components/PhotoCredit";
import { SafeImage } from "@/components/SafeImage";
import { TripFinder } from "@/components/TripFinder";
import { useLanguage } from "@/components/LanguageProvider";
import { forumPain } from "@/lib/i18n";
import { boxingDayGuideEndsMs } from "@/lib/boxingDayGuide";
import { calendarDateLocal, laterDate } from "@/lib/freshness";
import { emptyFilters, forumIntents, media, upcomingFixtureList, type FixtureFilters } from "@/lib/media";
import { useUpcomingNow } from "@/lib/useUpcomingNow";

export function HomePage() {
  const { locale, copy } = useLanguage();
  const nowMs = useUpcomingNow();
  const upcomingCount = upcomingFixtureList(nowMs).length;
  const [filters, setFilters] = useState<FixtureFilters>(emptyFilters());

  useEffect(() => {
    const minFrom = laterDate(media.date_window.from, calendarDateLocal(nowMs));
    if (filters.from < minFrom) setFilters((current) => ({ ...current, from: minFrom }));
  }, [filters.from, nowMs]);

  return (
    <main id="content">
      <section className="hero">
        <SafeImage
          src={media.hero_media.stadium_photo_url}
          alt={media.hero_media.caption}
          className="hero-img"
          eager
          width={media.hero_media.width}
          height={media.hero_media.height}
        />
        <div className="hero-overlay" />
        <div className="wrap hero-copy">
          <p className="eyebrow">{copy.heroKicker.replace("{count}", String(upcomingCount))}</p>
          <p className="brand-line brand-line-hero">{copy.brandLine}</p>
          <h1>{copy.heroTitle}</h1>
          <p className="hero-lead">{copy.heroLead}</p>
          <div className="hero-actions">
            <Link href="/trip-finder" className="lime-btn">
              {copy.heroTripCta}
            </Link>
            <Link href="/scam-check" className="hero-ghost">
              {copy.heroScamCta}
            </Link>
          </div>
          <TripFinder
            filters={filters}
            onChange={setFilters}
            compact
            onSubmit={() => {
              document.getElementById("fixture-dashboard")?.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
      </section>

      <div className="wrap home-stack">
        {boxingDayGuideEndsMs > nowMs ? (
          <Link href="/guides/boxing-day-football-tickets" className="guide-teaser">
            <span>{copy.boxingDayTeaser}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : null}
        <Link href="/guides/premier-league-tickets-without-membership" className="guide-teaser">
          <span>{copy.premierLeagueTeaser}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <Link href="/guides/football-in-london-january" className="guide-teaser">
          <span>{copy.londonTeaser}</span>
          <span aria-hidden="true">→</span>
        </Link>
        <HomePaths />
        <FixtureExplorer filters={filters} onFiltersChange={setFilters} showFinder={false} placement="home" />

        <section className="intent-strip">
          <div className="panel-head">
            <div>
              <h2>{copy.intentsTitle}</h2>
              <p className="page-lead">{copy.intentsLead}</p>
            </div>
            <Link href="/scam-check">{copy.navScam}</Link>
          </div>
          <div className="intent-grid">
            {forumIntents.map((intent) => (
              <article key={intent.id} className="intent-card">
                <p className="eyebrow">#{intent.rank}</p>
                <h3>{locale === "es" ? intent.query_pattern_es : intent.query_pattern_en}</h3>
                <p>{forumPain(locale, intent.id, intent.real_user_pain)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-clubs">
          <div className="panel-head">
            <h2>{copy.directoryTitle}</h2>
            <Link href="/clubs">{copy.navClubs}</Link>
          </div>
          <ClubDirectory showTable={false} />
        </section>

        <PhotoCredit photo={media.hero_media} />
      </div>
    </main>
  );
}
