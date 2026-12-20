"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function ClubRedirectView({ name, target, canonical }: { name: string; target: string; canonical: string }) {
  const { copy } = useLanguage();
  return (
    <main id="content" className="wrap page-pad">
      <h1>
        {name} · {copy.officialPortal}
      </h1>
      <p>
        {copy.redirectLead} <a href={target}>{canonical}</a>.
      </p>
    </main>
  );
}
