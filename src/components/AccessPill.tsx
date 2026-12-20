import { accessLabel } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import type { AccessStatus } from "@/lib/verdict";

export function AccessPill({ access, locale }: { access: AccessStatus; locale: Locale }) {
  return <span className={`access-pill access-${access}`}>{accessLabel(locale, access)}</span>;
}
