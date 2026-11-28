import { m } from "motion/react";
import { SKILLS } from "../../data/skills";
import { useLanguage } from "../../hooks/useLanguage";
import { TranslatableText } from "../atoms/TranslatableText";
import { SkillTile } from "../molecules/SkillTile";

export function SkillMarquee() {
  const { t } = useLanguage();

  return (
    <m.div
      className="rounded-[18px] px-5 py-5 sm:px-[26px] sm:py-6 border border-[var(--border)] shadow-[var(--shadow-sm)] mb-[18px]"
      style={{ background: "var(--skill-card-bg)" }}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center justify-between flex-wrap gap-2.5 mb-1">
        <h3 className="font-display text-[1.18rem] font-extrabold text-[var(--accent)]">
          <TranslatableText>{t("skills.title")}</TranslatableText>
        </h3>
      </div>
      <span className="block text-[0.7rem] font-bold tracking-[0.12em] uppercase text-[var(--text-secondary)] mb-[18px]">
        <TranslatableText>{t("skills.sub")}</TranslatableText>
      </span>

      <div className="marquee-viewport overflow-hidden w-full pt-2.5 pb-3.5">
        <div className="marquee-track">
          <div className="marquee-group flex items-start gap-7 pr-7">
            {SKILLS.map((skill) => (
              <SkillTile key={skill.id} skill={skill} />
            ))}
          </div>

          <div className="marquee-group marquee-group--dup flex items-start gap-7 pr-7" aria-hidden="true">
            {SKILLS.map((skill) => (
              <SkillTile key={`${skill.id}-dup`} skill={skill} isDuplicate />
            ))}
          </div>
        </div>
      </div>
    </m.div>
  );
}
