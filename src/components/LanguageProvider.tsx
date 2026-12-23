"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { t, type Copy } from "@/lib/i18n";
import { localeFromPath } from "@/lib/localePath";
import type { Locale } from "@/lib/types";

type LanguageContextValue = {
  locale: Locale;
  copy: Copy;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/** The address decides the language: /es/... is Spanish, everything else is English. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = localeFromPath(usePathname());

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo(() => ({ locale, copy: t(locale) }), [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
