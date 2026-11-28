import { useLanguage } from "../../hooks/useLanguage";
import type { ExperienceItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { Badge } from "../atoms/Badge";
import { TranslatableText } from "../atoms/TranslatableText";

export function ExperienceCard({ item }: { item: ExperienceItem }) {
  const { t } = useLanguage();
  const orgName = item.orgKey ? t(item.orgKey) : item.orgText ?? "";

  return (
    <article className="exp-card rounded-[18px] px-6 py-[22px] bg-[var(--bg-surface)] border border-[var(--border)] shadow-[var(--shadow-sm)] flex items-center gap-5 transition hover:border-[var(--accent-coral)] hover:shadow-[var(--shadow-md)]">
      <div className="w-[82px] h-[82px] rounded-[16px] bg-white border border-[var(--border)] overflow-hidden grid place-items-center shrink-0 shadow-[0_4px_12px_rgba(40,26,24,0.06)]">
        <img
          src={item.logoSrc}
          alt={item.logoAlt}
          loading="lazy"
          decoding="async"
          className={cn(
            "w-full h-full block",
            item.logoFit === "contain" ? "object-contain p-[7px]" : "object-cover"
          )}
        />
      </div>
      <div className="flex flex-col items-start gap-[5px]">
        <h3 className="font-display text-[1.04rem] font-extrabold text-[var(--ink)] leading-[1.25]">
          {item.orgKey ? <TranslatableText>{orgName}</TranslatableText> : orgName}
        </h3>
        <p className="text-[0.86rem] font-semibold text-[var(--accent)] leading-[1.35]">
          <TranslatableText>{t(item.roleKey)}</TranslatableText>
        </p>
        <Badge variant="period">
          <TranslatableText>{t(item.periodKey)}</TranslatableText>
        </Badge>
      </div>
    </article>
  );
}
