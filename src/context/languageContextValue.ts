import { createContext } from "react";
import type { Language } from "../types/portfolio";

export interface LanguageContextValue {
  lang: Language;
  targetLang: Language;
  isTranslating: boolean;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
