export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export type ProjectSlug =
  | "pos-modernization"
  | "payroll-system"
  | "garis-2-architect"
  | "smartdb-jakarta"
  | "spotidev"
  | "desa-digital"
  | "poketop";

export type ExperienceId = "payfirst" | "smartdb" | "ocbc" | "jds" | "gigih";
