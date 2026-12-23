"use client";

import { useEffect, useState } from "react";
import { ClubDirectory } from "@/components/ClubDirectory";
import { useLanguage } from "@/components/LanguageProvider";

export function ClubsPage() {
  const { copy } = useLanguage();
  // Read after load, so the full directory is in the static HTML that search engines see.
  const [initialQuery, setInitialQuery] = useState("");
  useEffect(() => {
    setInitialQuery(new URLSearchParams(window.location.search).get("q") ?? "");
  }, []);
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.navClubs}</p>
      <h1>{copy.directoryTitle}</h1>
      <p className="page-lead">{copy.directoryLead}</p>
      <ClubDirectory key={initialQuery} initialQuery={initialQuery} />
    </main>
  );
}
