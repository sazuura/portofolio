import { useLanguage } from "../../hooks/useLanguage";
import { TranslatableText } from "../atoms/TranslatableText";

export function EduPill() {
  const { t } = useLanguage();

  return (
    <div
      className="flex flex-col items-start gap-1 w-full px-4 py-3.5 rounded-[16px] text-[0.82rem] leading-[1.45] sm:inline-flex sm:flex-row sm:flex-wrap sm:items-center sm:w-auto sm:gap-x-3.5 sm:gap-y-1.5 sm:px-[22px] sm:py-2.5 sm:rounded-full sm:text-[0.86rem] border border-[#281A18]/15 dark:border-[var(--border)] shadow-[var(--shadow-sm)] text-[var(--text-charcoal)]"
      style={{ background: "var(--pill-edu-bg)" }}
    >
      <strong className="font-display text-[var(--accent)] font-bold">Universitas Pasundan</strong>
      <TranslatableText>{t("profile.edu")}</TranslatableText>
    </div>
  );
}
