import { AnimatePresence, m } from "motion/react";
import { useLanguage } from "../../hooks/useLanguage";

export function LanguageRefreshOverlay() {
  const { isTranslating, targetLang } = useLanguage();
  const isEnglish = targetLang === "en";

  return (
    <AnimatePresence>
      {isTranslating && (
        <m.div
          key="lang-refresh-overlay"
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center bg-[var(--bg-page)]/95 backdrop-blur-sm"
          data-lang-refresh-overlay="true"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <div className="fixed top-0 left-0 right-0 h-[3px] bg-[var(--border)] overflow-hidden">
            <div className="lang-refresh-progress h-full w-full" />
          </div>

          <div className="flex flex-col items-center gap-3 px-6 text-center">
            <span
              className="w-8 h-8 rounded-full border-[2.5px] border-[var(--border)] border-t-[var(--accent)] animate-spin"
              aria-hidden="true"
            />
            <span className="font-display text-[0.95rem] font-extrabold tracking-[-0.01em] text-[var(--ink)]">
              {isEnglish ? "English" : "Bahasa Indonesia"}
            </span>
            <span className="text-[0.78rem] font-medium text-[var(--text-secondary)]">
              {isEnglish ? "Refreshing page..." : "Memuat ulang halaman..."}
            </span>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
