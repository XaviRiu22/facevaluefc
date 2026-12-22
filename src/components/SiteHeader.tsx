"use client";

import Link from "next/link";
import { BrandLockup } from "@/components/LogoMark";
import { useLanguage } from "@/components/LanguageProvider";

export function SiteHeader() {
  const { locale, setLocale, copy } = useLanguage();

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="wordmark" aria-label={copy.brand}>
          <BrandLockup tone="on-dark" />
        </Link>
        <nav className="site-nav" aria-label={copy.brand}>
          <Link href="/fixtures">{copy.navFixtures}</Link>
          <Link href="/clubs">
            <span className="only-desktop">{copy.navClubs}</span>
            <span className="only-mobile">{copy.navClubsShort}</span>
          </Link>
          <Link href="/trip-finder">{copy.navTrip}</Link>
          <Link href="/scam-check">{copy.navScam}</Link>
        </nav>
        <div className="lang-toggle" role="group" aria-label={copy.langToggle}>
          <button type="button" className={locale === "en" ? "is-active" : ""} onClick={() => setLocale("en")}>
            EN
          </button>
          <span>|</span>
          <button type="button" className={locale === "es" ? "is-active" : ""} onClick={() => setLocale("es")}>
            ES
          </button>
        </div>
      </div>
    </header>
  );
}
