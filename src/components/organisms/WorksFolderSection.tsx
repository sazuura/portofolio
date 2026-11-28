import { motion } from "motion/react";
import { WORK_FOLDERS } from "../../data/folders";
import { useLanguage } from "../../hooks/useLanguage";
import { Divider } from "../atoms/Divider";
import { SectionKicker } from "../atoms/SectionKicker";
import { FolderCard } from "../molecules/FolderCard";

export function WorksFolderSection() {
  const { t } = useLanguage();

  return (
    <section className="works-section" id="works">
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
      >
        <div className="works-header">
          <SectionKicker label={t("works.kicker")} variant="profile" className="mb-0" />
        </div>

        <div className="folder-grid">
          {WORK_FOLDERS.map((folder) => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </div>

        <Divider style={{ marginTop: 56 }} />
      </motion.div>
    </section>
  );
}
