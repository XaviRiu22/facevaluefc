"use client";

import Link from "@/components/LocaleLink";
import NextLink from "next/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { BrandLockup } from "@/components/LogoMark";
import { useLanguage } from "@/components/LanguageProvider";
import { localizedPath } from "@/lib/localePath";
import type { Locale } from "@/lib/types";

const languages: Locale[] = ["en", "es"];

export function SiteHeader() {
  const { locale, copy } = useLanguage();
  // /club/<id>/ is an English-only redirect to /clubs/<id>/, and the 404 page has no address of its own.
  const path = (usePathname() ?? "/").replace(/^\/club\//, "/clubs/").replace(/^\/_not-found.*/, "/");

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
          {languages.map((language, index) => (
            <Fragment key={language}>
              {index > 0 ? <span>|</span> : null}
              <NextLink
                href={localizedPath(path, language)}
                hrefLang={language}
                lang={language}
                className={locale === language ? "is-active" : ""}
                aria-current={locale === language ? "true" : undefined}
              >
                {language.toUpperCase()}
              </NextLink>
            </Fragment>
          ))}
        </div>
      </div>
    </header>
  );
}
