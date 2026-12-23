import type { Locale } from "@/lib/types";

/** Spanish pages live under /es/ with the same paths as the English ones. */
export function localeFromPath(pathname: string | null): Locale {
  return pathname === "/es" || pathname?.startsWith("/es/") ? "es" : "en";
}

/** Same page in the given language. Takes an internal path in either language. */
export function localizedPath(path: string, locale: Locale): string {
  const base = localeFromPath(path) === "es" ? path.slice(3) || "/" : path;
  if (locale === "en") return base;
  return base === "/" ? "/es/" : `/es${base}`;
}
