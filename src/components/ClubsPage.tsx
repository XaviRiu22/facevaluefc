"use client";

import { useSearchParams } from "next/navigation";
import { ClubDirectory } from "@/components/ClubDirectory";
import { useLanguage } from "@/components/LanguageProvider";

export function ClubsPage() {
  const { copy } = useLanguage();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  return (
    <main id="content" className="wrap page-pad">
      <p className="eyebrow">{copy.navClubs}</p>
      <h1>{copy.directoryTitle}</h1>
      <p className="page-lead">{copy.directoryLead}</p>
      <ClubDirectory initialQuery={initialQuery} />
    </main>
  );
}
