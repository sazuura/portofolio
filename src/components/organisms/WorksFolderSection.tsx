import { m } from "motion/react";
import { WORK_FOLDERS } from "../../data/folders";
import { useLanguage } from "../../hooks/useLanguage";
import { Divider } from "../atoms/Divider";
import { SectionKicker } from "../atoms/SectionKicker";
import { TranslatableText } from "../atoms/TranslatableText";
import { FolderCard } from "../molecules/FolderCard";

export function WorksFolderSection() {
  const { t } = useLanguage();

  return (
    <section className="pt-8 pb-3 md:pt-[54px] md:pb-5" id="works">
      <m.div
        className="w-full max-w-[1120px] mx-auto px-6"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-20 sm:mb-14 lg:mb-[34px]">
          <SectionKicker
            label={<TranslatableText>{t("works.kicker")}</TranslatableText>}
            variant="profile"
            className="mb-0"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-[108px] sm:gap-y-16 sm:gap-x-6 lg:gap-[22px]">
          {WORK_FOLDERS.map((folder) => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </div>

        <Divider className="mt-8 md:mt-14" />
      </m.div>
    </section>
  );
}
