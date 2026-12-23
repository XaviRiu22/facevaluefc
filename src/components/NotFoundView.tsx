"use client";

import Link from "@/components/LocaleLink";
import { useLanguage } from "@/components/LanguageProvider";

export function NotFoundView() {
  const { copy } = useLanguage();
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.brand}</p>
      <h1>{copy.notFoundTitle}</h1>
      <p className="page-lead">{copy.notFoundLead}</p>
      <p>
        <Link href="/clubs" className="text-link">
          {copy.navClubs}
        </Link>
      </p>
    </main>
  );
}
