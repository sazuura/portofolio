import { m } from "motion/react";
import { EXPERIENCES } from "../../data/experiences";
import { useLanguage } from "../../hooks/useLanguage";
import { useModal } from "../../hooks/useModal";
import type { ExperienceItem } from "../../types/portfolio";
import { SectionKicker } from "../atoms/SectionKicker";
import { TranslatableText } from "../atoms/TranslatableText";
import { ExperienceCard } from "../molecules/ExperienceCard";
import { ExperienceDetailModal } from "./ExperienceDetailModal";

export function ExperienceSection() {
  const { t } = useLanguage();
  const { selectedItem, open, close } = useModal<ExperienceItem>();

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXPERIENCES.map((exp) => (
            <ExperienceCard key={exp.id} item={exp} onSelect={open} />
          ))}
        </div>
      </m.div>

      <ExperienceDetailModal experience={selectedItem} onClose={close} />
    </section>
  );
}
