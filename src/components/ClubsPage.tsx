"use client";

import { ClubDirectory } from "@/components/ClubDirectory";
import { useLanguage } from "@/components/LanguageProvider";

export function ClubsPage() {
  const { copy } = useLanguage();
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.navClubs}</p>
      <h1>{copy.directoryTitle}</h1>
      <p className="page-lead">{copy.directoryLead}</p>
      <ClubDirectory />
    </main>
  );
}
