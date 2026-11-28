import { useLanguage } from "../../hooks/useLanguage";
import type { Language } from "../../types/portfolio";
import { cn } from "../../utils/cn";

const LANGUAGES: Language[] = ["id", "en"];

export function LanguageSwitch() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="lang-pill" role="group" aria-label="Pemilihan Bahasa">
      {LANGUAGES.map((code) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            className={cn("lang-btn", active && "active")}
            aria-pressed={active}
            onClick={() => setLang(code)}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
