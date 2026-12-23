"use client";

import Link from "@/components/LocaleLink";
import { BrandLockup } from "@/components/LogoMark";
import { useLanguage } from "@/components/LanguageProvider";

export function SiteFooter() {
  const { copy } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="wordmark">
            <BrandLockup tone="on-dark" />
          </p>
          <p className="brand-line">{copy.brandLine}</p>
          <p>{copy.footerBlurb}</p>
        </div>
        <div>
          <p>{copy.footerAffiliate}</p>
          <p>{copy.footerData}</p>
          <p>{copy.footerLegal}</p>
        </div>
        <div className="footer-links">
          <Link href="/fixtures">{copy.navFixtures}</Link>
          <Link href="/clubs">{copy.navClubs}</Link>
          <Link href="/trip-finder">{copy.navTrip}</Link>
          <Link href="/scam-check">{copy.navScam}</Link>
          <Link href="/guides/premier-league-tickets-without-membership">{copy.navPremierLeague}</Link>
          <Link href="/guides/boxing-day-football-tickets">{copy.navBoxingDay}</Link>
          <Link href="/guides/football-in-london-january">{copy.navLondon}</Link>
          <Link href="/about">{copy.navAbout}</Link>
        </div>
      </div>
    </footer>
  );
}
