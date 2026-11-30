import { m } from "motion/react";
import { ASSETS } from "../../data/assets";
import { useLanguage } from "../../hooks/useLanguage";
import { SectionKicker } from "../atoms/SectionKicker";
import { SparkleStar } from "../atoms/SparkleStar";
import { TranslatableText } from "../atoms/TranslatableText";
import { EduPill } from "../molecules/EduPill";
import { InterestSection } from "./InterestSection";
import { SkillMarquee } from "./SkillMarquee";

export function ProfileSection() {
  const { t } = useLanguage();

  return (
    <section className="pt-5 pb-9 md:pt-7 md:pb-[48px]" id="profile">
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <m.div
          className="grid grid-cols-1 lg:grid-cols-[0.66fr_1.34fr] items-center gap-7 lg:gap-12 mb-8 md:mb-11"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.4 }}
        >
          <div className="relative w-[min(268px,72vw)] aspect-square mx-auto">
            <div className="w-full h-full rounded-full border-[2.5px] border-[var(--ink)] overflow-hidden bg-[var(--bg-butter)] shadow-[var(--shadow-md)] relative z-[2]">
              <img
                className="w-full h-full object-cover object-[center_20%] block"
                src={ASSETS.profilePortrait}
                alt="Salma Az Zahra"
                decoding="async"
              />
            </div>

            <SparkleStar motionVariant="pulse" className="top-[8%] -left-[3%] w-7 [animation-delay:0.2s]" gradientColors={["#FCF6D4", "#C19E71"]} />
            <SparkleStar motionVariant="float" className="-top-[5%] -right-[6%] w-[58px] [animation-delay:0s]" gradientColors={["#D5806F", "#A8554A"]} />
            <SparkleStar motionVariant="spin" className="bottom-[6%] -left-[7%] w-[46px] [animation-delay:1.1s]" gradientColors={["#F2C09D", "#C19E71"]} />
            <SparkleStar motionVariant="orbit" className="-bottom-[4%] right-[6%] w-[34px] [animation-delay:0.7s]" gradientColors={["#A8554A", "#562B21"]} />
          </div>

          <div>
            <SectionKicker label={<TranslatableText>{t("profile.kicker")}</TranslatableText>} variant="profile" />
            <h2
              className="font-editorial font-bold leading-[1.08] tracking-[-0.02em] text-[var(--ink)] mb-3.5"
              style={{ fontSize: "clamp(2.25rem, 4.2vw, 3.1rem)" }}
            >
              Salma Az Zahra
            </h2>

            <p className="text-[0.96rem] leading-[1.75] text-[var(--text-secondary)] text-justify mb-5 [&_strong]:text-[var(--accent)] [&_strong]:font-bold">
              <TranslatableText lines={3}>
                {t("profile.bioBeforeUnpas")}
                <strong>{t("profile.bioUnpas")}</strong>
                {t("profile.bioAfterUnpas")}
                <strong>{t("profile.bioSparkle")}</strong>
                {t("profile.bioAfterSparkle")}
                <strong>{t("profile.bioAfterEffects")}</strong>
                {t("profile.bioAfterAe")}
                <strong>{t("profile.bioTech")}</strong>
                {t("profile.bioAfterTech")}
                <strong>{t("profile.bioDiskom")}</strong>
                {t("profile.bioAndCyber")}
                <strong>{t("profile.bioCyber")}</strong>
                {t("profile.bioAfterCyber")}
                <strong>{t("profile.bioHmtif")}</strong>
                {t("profile.bioAfterHmtif")}
                <strong>{t("profile.bioGame")}</strong>
                {t("profile.bioEnd")}
              </TranslatableText>
            </p>

            <EduPill />
          </div>
        </m.div>

        <SkillMarquee />
        <InterestSection />
      </div>
    </section>
  );
}
