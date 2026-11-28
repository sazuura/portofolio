import { useCallback, useEffect, useState, type ReactNode } from "react";
import { translations, type TranslationKey } from "../data/translations";
import { storageService } from "../services/storageService";
import type { Language } from "../types/portfolio";
import { LanguageContext } from "./languageContextValue";

const LANG_STORAGE_KEY = "salma_portfolio_lang";

function resolveInitialLang(): Language {
  const stored = storageService.getItem(LANG_STORAGE_KEY);
  return stored === "en" ? "en" : "id";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(resolveInitialLang);

  useEffect(() => {
    const normalized: Language = lang === "en" ? "en" : "id";
    document.documentElement.setAttribute("lang", normalized);
    storageService.setItem(LANG_STORAGE_KEY, normalized);
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang === "en" ? "en" : "id");
  }, []);

  const t = useCallback(
    (key: string): string => {
      const dict = translations[lang] as Record<string, string>;
      return dict[key as TranslationKey] ?? key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
