import { useLanguage } from "../../hooks/useLanguage";
import { Button } from "../atoms/Button";
import { Divider } from "../atoms/Divider";
import { SectionKicker } from "../atoms/SectionKicker";
import { TranslatableText } from "../atoms/TranslatableText";

export function CategoryHeader({ titleKey }: { titleKey: string }) {
  const { t } = useLanguage();

  return (
    <section className="pt-[34px]">
      <div className="w-full max-w-[1120px] mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-[26px] pb-[26px]">
          <Button variant="pill" to="/#works">
            <span className="transition-transform duration-200 group-hover:-translate-x-[3px]" aria-hidden="true">
              ←
            </span>
            <TranslatableText>{t("page.back")}</TranslatableText>
          </Button>
          <div>
            <SectionKicker label={<TranslatableText>{t("works.kicker")}</TranslatableText>} variant="page" />
            <h1
              className="page-title font-editorial font-bold tracking-[-0.02em] leading-[1.06] text-[var(--ink)]"
              style={{ fontSize: "clamp(2.15rem, 4.4vw, 3.1rem)" }}
            >
              <TranslatableText>{t(titleKey)}</TranslatableText>
            </h1>
          </div>
        </div>
        <Divider />
      </div>
    </section>
  );
}
