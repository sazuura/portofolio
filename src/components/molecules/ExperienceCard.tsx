import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";
import type { ExperienceItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { Badge } from "../atoms/Badge";
import { TranslatableText } from "../atoms/TranslatableText";

export interface ExperienceCardProps {
  item: ExperienceItem;
  onSelect: (item: ExperienceItem, triggerEl: HTMLElement) => void;
}

export function ExperienceCard({ item, onSelect }: ExperienceCardProps) {
  const { t } = useLanguage();
  const orgName = item.orgKey ? t(item.orgKey) : item.orgText ?? "";

  return (
    <button
      type="button"
      onClick={(e) => onSelect(item, e.currentTarget)}
      aria-label={`${orgName} (${t(item.roleKey)})`}
      className="exp-card group relative w-full text-left rounded-[18px] px-5 py-5 bg-[var(--bg-surface)] border border-[var(--border)] shadow-[var(--shadow-sm)] flex items-center gap-4 transition hover:border-[var(--accent-coral)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
    >
      <ArrowUpRight
        size={15}
        aria-hidden="true"
        className="absolute top-3.5 right-3.5 text-[var(--text-secondary)] opacity-60 transition-all duration-200 group-hover:opacity-100 group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />

      <div className="w-[70px] h-[70px] sm:w-[76px] sm:h-[76px] rounded-[16px] bg-white border border-[var(--border)] overflow-hidden grid place-items-center shrink-0 shadow-[0_4px_12px_rgba(40,26,24,0.06)]">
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

      <div className="flex flex-col items-start gap-[5px] min-w-0 pr-4">
        <h3 className="font-display text-[1.02rem] font-extrabold text-[var(--ink)] leading-[1.25]">
          {item.orgKey ? <TranslatableText>{orgName}</TranslatableText> : orgName}
        </h3>
        <p className="text-[0.84rem] font-semibold text-[var(--accent)] leading-[1.35]">
          <TranslatableText>{t(item.roleKey)}</TranslatableText>
        </p>
        <Badge variant="period">
          <TranslatableText>{t(item.periodKey)}</TranslatableText>
        </Badge>
      </div>
    </button>
  );
}
