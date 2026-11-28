import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { translations, type TranslationKey } from "../data/translations";
import { storageService } from "../services/storageService";
import type { Language } from "../types/portfolio";
import { LanguageContext } from "./languageContextValue";

const LANG_STORAGE_KEY = "salma_portfolio_lang";
const DEFAULT_TRANSITION_MS = 420;

function resolveInitialLang(): Language {
  const stored = storageService.getItem(LANG_STORAGE_KEY);
  return stored === "en" ? "en" : "id";
}

export interface LanguageProviderProps {
  children: ReactNode;
  transitionMs?: number;
}

export function LanguageProvider({
  children,
  transitionMs = DEFAULT_TRANSITION_MS
}: LanguageProviderProps) {
  const [lang, setLangState] = useState<Language>(resolveInitialLang);
  const [targetLang, setTargetLang] = useState<Language>(lang);
  const [isTranslating, setIsTranslating] = useState(false);
  const swapTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (swapTimerRef.current !== null) {
      window.clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }
    if (endTimerRef.current !== null) {
      window.clearTimeout(endTimerRef.current);
      endTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  useEffect(() => {
    if (isTranslating) {
      document.documentElement.setAttribute("data-translating", "true");
    } else {
      document.documentElement.removeAttribute("data-translating");
    }
  }, [isTranslating]);

  useEffect(() => {
    return () => {
      clearTimers();
      document.documentElement.removeAttribute("data-translating");
    };
  }, [clearTimers]);

  const setLang = useCallback(
    (nextLang: Language) => {
      const normalized: Language = nextLang === "en" ? "en" : "id";
      if (normalized === targetLang && !isTranslating) {
        return;
      }

      clearTimers();
      setTargetLang(normalized);
      storageService.setItem(LANG_STORAGE_KEY, normalized);
      setIsTranslating(true);

      const swapDelayMs = Math.max(15, Math.round(transitionMs * 0.48));
      swapTimerRef.current = window.setTimeout(() => {
        setLangState(normalized);
        swapTimerRef.current = null;
      }, swapDelayMs);

      endTimerRef.current = window.setTimeout(() => {
        setIsTranslating(false);
        endTimerRef.current = null;
      }, transitionMs);
    },
    [targetLang, isTranslating, transitionMs, clearTimers]
  );

  const t = useCallback(
    (key: string): string => {
      const dict = translations[lang] as Record<string, string>;
      return dict[key as TranslationKey] ?? key;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, targetLang, isTranslating, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
