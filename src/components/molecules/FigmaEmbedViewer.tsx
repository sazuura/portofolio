import { useState } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import type { FigmaEmbedConfig } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { TranslatableText } from "../atoms/TranslatableText";

export interface FigmaEmbedViewerProps {
  embed: FigmaEmbedConfig;
  title: string;
}

export function FigmaEmbedViewer({ embed, title }: FigmaEmbedViewerProps) {
  const { t } = useLanguage();
  const [activeMode, setActiveMode] = useState<"design" | "proto">("design");

  const hasProto = Boolean(embed.protoEmbedUrl && embed.protoUrl);
  const mode = hasProto ? activeMode : "design";
  const iframeSrc = mode === "design" ? embed.designEmbedUrl : (embed.protoEmbedUrl as string);
  const fullUrl = mode === "design" ? embed.designUrl : (embed.protoUrl as string);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {hasProto ? (
          <div
            className="inline-flex items-center gap-1.5 p-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-sm)]"
            role="tablist"
            aria-label={title}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "design"}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-[0.78rem] font-bold transition-colors",
                activeMode === "design"
                  ? "bg-[var(--accent)] text-[#FCF6D4]"
                  : "text-[var(--text-secondary)] hover:text-[var(--ink)]"
              )}
              onClick={() => setActiveMode("design")}
            >
              <TranslatableText>{t("web.figma.tabDesign")}</TranslatableText>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === "proto"}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-[0.78rem] font-bold transition-colors",
                activeMode === "proto"
                  ? "bg-[var(--accent)] text-[#FCF6D4]"
                  : "text-[var(--text-secondary)] hover:text-[var(--ink)]"
              )}
              onClick={() => setActiveMode("proto")}
            >
              <TranslatableText>{t("web.figma.tabProto")}</TranslatableText>
            </button>
          </div>
        ) : (
          <span />
        )}

        <a
          href={fullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--ink)] text-[0.78rem] font-bold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <TranslatableText>{t("web.figma.openFull")}</TranslatableText>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="w-full aspect-[16/10] min-h-[380px] sm:min-h-[480px] md:min-h-[540px] rounded-[18px] overflow-hidden border border-[var(--border)] shadow-[var(--shadow-sm)] bg-[var(--bg-surface)]">
        <iframe
          key={mode}
          src={iframeSrc}
          title={title}
          className="w-full h-full border-0 block"
          loading="lazy"
          allowFullScreen
        />
      </div>

      <p className="text-[0.8rem] text-[var(--text-secondary)] leading-[1.5]">
        <TranslatableText>{t(embed.screensSummaryKey)}</TranslatableText>
      </p>
    </div>
  );
}
