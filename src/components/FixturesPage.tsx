"use client";

import { FixtureExplorer } from "@/components/FixtureExplorer";
import { useLanguage } from "@/components/LanguageProvider";

export function FixturesPage() {
  const { copy } = useLanguage();
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.navFixtures}</p>
      <h1>{copy.upcoming}</h1>
      <p className="page-lead">{copy.fixturesLead}</p>
      <FixtureExplorer initialShowAll placement="fixture" />
    </main>
  );
}
