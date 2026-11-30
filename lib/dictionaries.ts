import type { Locale } from "./i18n";
import type en from "@/dictionaries/en.json";

export type Dictionary = typeof en;

// id.json must match en.json's shape, enforced by this type.
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  id: () => import("@/dictionaries/id.json").then((m) => m.default),
};

export const getDictionary = (lang: Locale) => dictionaries[lang]();
