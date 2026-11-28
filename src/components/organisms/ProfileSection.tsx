import { motion } from "motion/react";
import { ASSETS } from "../../data/assets";
import { useLanguage } from "../../hooks/useLanguage";
import { SectionKicker } from "../atoms/SectionKicker";
import { SparkleStar } from "../atoms/SparkleStar";
import { EduPill } from "../molecules/EduPill";
import { InterestSection } from "./InterestSection";
import { SkillMarquee } from "./SkillMarquee";

export function ProfileSection() {
  const { t } = useLanguage();

  return (
    <section className="profile-section" id="profile">
      <div className="container">
        <motion.div
          className="profile-top"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.5 }}
        >
          <div className="profile-avatar-wrap">
            <div className="profile-avatar-ring">
              <img className="profile-photo" src={ASSETS.profilePortrait} alt="Salma Az Zahra" />
            </div>

            <SparkleStar className="sparkle-grad--tl" gradientColors={["#FCF6D4", "#C19E71"]} />
            <SparkleStar className="sparkle-grad--tr" gradientColors={["#D5806F", "#A8554A"]} />
            <SparkleStar className="sparkle-grad--bl" gradientColors={["#F2C09D", "#C19E71"]} />
            <SparkleStar className="sparkle-grad--br" gradientColors={["#A8554A", "#562B21"]} />
          </div>

          <div>
            <SectionKicker label={t("profile.kicker")} variant="profile" />
            <h2 className="profile-name">Salma Az Zahra</h2>

            <p className="profile-bio">
              {t("profile.bioBeforeUnpas")}
              <strong>{t("profile.bioUnpas")}</strong>
              {t("profile.bioAfterUnpas")}
              <strong>{t("profile.bioDiskom")}</strong>
              {t("profile.bioAfterDiskom")}
              <strong>{t("profile.bioHmtif")}</strong>
              {t("profile.bioMiddle")}
              <strong>{t("profile.bioTech")}</strong>
              {t("profile.bioAndRole")}
              <strong>{t("profile.bioGame")}</strong>
              {t("profile.bioEnd")}
            </p>

            <EduPill />
          </div>
        </motion.div>

        <SkillMarquee />
        <InterestSection />
      </div>
    </section>
  );
}
