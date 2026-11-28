import { useLanguage } from "../../hooks/useLanguage";
import type { Language } from "../../types/portfolio";
import { cn } from "../../utils/cn";

const LANGUAGES: Language[] = ["id", "en"];

export function LanguageSwitch() {
  const { targetLang, setLang } = useLanguage();

  return (
    <div
      className="inline-flex p-[3px] rounded-full border border-[var(--border)] bg-[var(--bg-surface)]"
      role="group"
      aria-label="Pemilihan Bahasa"
    >
      {LANGUAGES.map((code) => {
        const active = targetLang === code;
        return (
          <button
            key={code}
            type="button"
            className={cn(
              "text-[0.72rem] font-bold tracking-[0.04em] px-2.5 py-1 rounded-full transition-colors",
              active
                ? "bg-[var(--ink)] text-[var(--bg-page)] dark:text-[#141416]"
                : "text-[var(--text-secondary)]"
            )}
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
