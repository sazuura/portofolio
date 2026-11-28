import { motion } from "motion/react";
import { INTERESTS } from "../../data/interests";
import { useLanguage } from "../../hooks/useLanguage";
import { Pill } from "../atoms/Pill";

export function InterestSection() {
  const { t } = useLanguage();

  return (
    <motion.div
      className="interest-card"
      id="interest"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      <h3 className="card-dot-title">
        <span className="dot-sm" aria-hidden="true" />
        <span>{t("interest.title")}</span>
      </h3>

      <div className="interest-pills">
        {INTERESTS.map((item) => (
          <Pill key={item.id} variant={item.variant}>
            {t(item.key)}
          </Pill>
        ))}
      </div>
    </motion.div>
  );
}
