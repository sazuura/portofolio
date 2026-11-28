import { m } from "motion/react";
import { INTERESTS } from "../../data/interests";
import { useLanguage } from "../../hooks/useLanguage";
import { Pill } from "../atoms/Pill";
import { TranslatableText } from "../atoms/TranslatableText";

export function InterestSection() {
  const { t } = useLanguage();

  return (
    <m.div
      className="rounded-[18px] px-5 pt-5 pb-5 sm:px-[26px] sm:pt-[22px] sm:pb-6 border border-[var(--border)] shadow-[var(--shadow-sm)]"
      style={{ background: "var(--interest-card-bg)" }}
      id="interest"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="font-display text-[1.18rem] font-extrabold text-[var(--accent)]">
        <TranslatableText>{t("interest.title")}</TranslatableText>
      </h3>

      <div className="flex flex-wrap gap-2.5 mt-3.5">
        {INTERESTS.map((item) => (
          <Pill key={item.id} variant={item.variant}>
            <TranslatableText>{t(item.key)}</TranslatableText>
          </Pill>
        ))}
      </div>
    </m.div>
  );
}
