import { m } from "motion/react";
import { useLanguage } from "../../hooks/useLanguage";
import { Badge } from "../atoms/Badge";
import { Divider } from "../atoms/Divider";
import { Pill } from "../atoms/Pill";
import { SparkleStar } from "../atoms/SparkleStar";
import { TranslatableText } from "../atoms/TranslatableText";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="pt-7 pb-3 md:pt-[52px] md:pb-8" id="hero">
      <m.div
        className="w-full max-w-[1120px] mx-auto px-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="flex items-center gap-[9px] mb-2.5">
          <span
            className="w-6 h-6 rounded-full border-[1.4px] border-[var(--accent)] inline-block"
            aria-hidden="true"
          />
          <Badge variant="year">2026</Badge>
        </div>

        <div className="relative flex justify-center items-center pt-2.5 pb-3.5">
          <h1
            className="font-display font-black leading-[0.9] tracking-[-0.025em] uppercase text-[var(--ink)] text-center select-none"
            style={{
              fontSize: "clamp(2.65rem, 11.6vw, 9.2rem)"
            }}
          >
            <TranslatableText>{t("hero.title")}</TranslatableText>
          </h1>

          <SparkleStar motionVariant="spin" className="-top-2 right-[2%] w-5 text-[var(--accent)] [animation-delay:0s]" />
          <SparkleStar motionVariant="pulse" className="top-[14%] right-0 w-[11px] text-[var(--accent-gold)] [animation-delay:0.8s]" />
          <SparkleStar motionVariant="drift" className="bottom-1 left-[0.5%] w-[18px] text-[var(--accent-coral)] [animation-delay:0.4s]" />
          <SparkleStar motionVariant="float" className="top-1 left-[26%] w-3 text-[var(--accent-gold)] [animation-delay:1.4s]" />
          <SparkleStar motionVariant="orbit" className="bottom-1.5 right-[22%] w-[13px] text-[var(--accent)] [animation-delay:1.0s]" />

          <span
            className="star-motion-float absolute rounded-full pointer-events-none w-1.5 h-1.5 -top-1 left-[52%] bg-[var(--accent-coral)] [animation-delay:0.6s]"
            aria-hidden="true"
          />
          <span
            className="star-motion-drift absolute rounded-full pointer-events-none w-[5px] h-[5px] bottom-2.5 left-[14%] bg-[var(--accent-gold)] [animation-delay:1.8s]"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3.5 mt-2">
          <Pill variant="role">
            <TranslatableText>{t("hero.role")}</TranslatableText>
          </Pill>

          <div className="inline-flex items-center sm:gap-[9px]">
            <span
              className="hidden sm:inline-block w-2 h-2 rounded-full bg-[var(--accent-gold)] shrink-0"
              aria-hidden="true"
            />
            <Pill variant="name">Salma Az Zahra</Pill>
          </div>
        </div>

        <Divider className="mt-6 md:mt-11" />
      </m.div>
    </section>
  );
}
