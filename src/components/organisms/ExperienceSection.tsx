import { m } from "motion/react";
import { EXPERIENCES } from "../../data/experiences";
import { useLanguage } from "../../hooks/useLanguage";
import { SectionKicker } from "../atoms/SectionKicker";
import { TranslatableText } from "../atoms/TranslatableText";
import { ExperienceCard } from "../molecules/ExperienceCard";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section className="pt-8 pb-10 md:pt-[54px] md:pb-[66px]" id="experience">
      <m.div
        className="w-full max-w-[1120px] mx-auto px-6"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-6">
          <SectionKicker
            label={<TranslatableText>{t("exp.kicker")}</TranslatableText>}
            variant="profile"
            className="mb-0"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {EXPERIENCES.map((exp) => (
            <ExperienceCard key={exp.id} item={exp} />
          ))}
        </div>
      </m.div>
    </section>
  );
}
