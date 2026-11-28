import { motion } from "motion/react";
import { SKILLS } from "../../data/skills";
import { useLanguage } from "../../hooks/useLanguage";
import { SkillTile } from "../molecules/SkillTile";

export function SkillMarquee() {
  const { t } = useLanguage();

  return (
    <motion.div
      className="skill-bento-bar"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
    >
      <div className="skill-bar-head">
        <h3 className="card-dot-title">
          <span className="dot-sm dot-sm--gold" aria-hidden="true" />
          <span>{t("skills.title")}</span>
        </h3>
      </div>
      <span className="skill-bar-sub">{t("skills.sub")}</span>

      <div className="marquee-viewport">
        <div className="marquee-track">
          <div className="marquee-group">
            {SKILLS.map((skill) => (
              <SkillTile key={skill.id} skill={skill} />
            ))}
          </div>

          <div className="marquee-group marquee-group--dup" aria-hidden="true">
            {SKILLS.map((skill) => (
              <SkillTile key={`${skill.id}-dup`} skill={skill} isDuplicate />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
