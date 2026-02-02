import { Locale, locales, defaultLocale } from "@/src/lib/dictionaries";

export const i18n = {
  locales,
  defaultLocale,
} as const;

export type { Locale };
