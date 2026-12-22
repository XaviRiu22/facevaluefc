"use client";

import { FixtureExplorer } from "@/components/FixtureExplorer";
import { useLanguage } from "@/components/LanguageProvider";

export function TripFinderPage() {
  const { copy } = useLanguage();
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.navTrip}</p>
      <h1>{copy.tripTitle}</h1>
      <p className="page-lead">{copy.tripLead}</p>
      <FixtureExplorer initialShowAll placement="trip" />
    </main>
  );
}
