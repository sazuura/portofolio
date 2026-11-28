import { useLanguage } from "../../hooks/useLanguage";
import { TranslatableText } from "../atoms/TranslatableText";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--border)] py-6 text-center text-[0.82rem] text-[var(--text-secondary)]">
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <p>
          <TranslatableText>{t("footer.copy")}</TranslatableText>
        </p>
      </div>
    </footer>
  );
}
