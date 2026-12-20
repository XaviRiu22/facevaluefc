"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function SkipLink() {
  const { copy } = useLanguage();
  return (
    <a className="skip-link" href="#content">
      {copy.skip}
    </a>
  );
}
