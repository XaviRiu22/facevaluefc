"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { localizedPath } from "@/lib/localePath";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/** Internal link that stays in the reader's language. */
export default function LocaleLink({ href, ...props }: Props) {
  const { locale } = useLanguage();
  return <Link href={localizedPath(href, locale)} {...props} />;
}
