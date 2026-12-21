"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export function SiteFooter() {
  const { copy } = useLanguage();
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="wordmark">FaceValueFC</p>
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
        </div>
      </div>
    </footer>
  );
}
