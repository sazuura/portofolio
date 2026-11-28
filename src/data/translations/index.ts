import { commonTranslations } from "./common";
import { homeTranslations } from "./home";
import { karyaTranslations } from "./karya";

export const translations = {
  id: {
    ...commonTranslations.id,
    ...homeTranslations.id,
    ...karyaTranslations.id
  },
  en: {
    ...commonTranslations.en,
    ...homeTranslations.en,
    ...karyaTranslations.en
  }
} as const;

export type TranslationKey = keyof typeof translations.id;
