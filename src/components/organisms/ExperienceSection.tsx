import { motion } from "motion/react";
import { EXPERIENCES } from "../../data/experiences";
import { useLanguage } from "../../hooks/useLanguage";
import { SectionKicker } from "../atoms/SectionKicker";
import { ExperienceCard } from "../molecules/ExperienceCard";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section className="experience-section" id="experience">
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
      >
        <div className="exp-header">
          <SectionKicker label={t("exp.kicker")} variant="profile" className="mb-0" />
        </div>

        <div className="exp-grid">
          {EXPERIENCES.map((exp) => (
            <ExperienceCard key={exp.id} item={exp} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
