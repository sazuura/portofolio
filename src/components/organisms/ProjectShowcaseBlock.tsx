import { m } from "motion/react";
import { useLanguage } from "../../hooks/useLanguage";
import type { ProjectBlockConfig, SlideItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { Badge } from "../atoms/Badge";
import { TranslatableText } from "../atoms/TranslatableText";
import { FigmaEmbedViewer } from "../molecules/FigmaEmbedViewer";
import { PanelCarousel } from "../molecules/PanelCarousel";
import { StripCarousel } from "../molecules/StripCarousel";

export interface ProjectShowcaseBlockProps {
  project: ProjectBlockConfig;
  onSelectSlide: (slide: SlideItem, triggerEl: HTMLElement) => void;
}

export function ProjectShowcaseBlock({
  project,
  onSelectSlide
}: ProjectShowcaseBlockProps) {
  const { t } = useLanguage();
  const orgName = project.orgKey ? t(project.orgKey) : project.orgText ?? "";

  return (
    <m.article
      className="flex flex-col gap-6"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.38 }}
    >
      <div className="flex items-center gap-4">
        <div
          className={cn(
            "w-[58px] h-[58px] rounded-[14px] bg-white border border-[var(--border)] shadow-[var(--shadow-sm)] overflow-hidden grid place-items-center shrink-0 [&_svg]:w-full [&_svg]:h-full",
            project.logoContain && "p-1.5"
          )}
        >
          {project.logoSrc ? (
            <img
              src={project.logoSrc}
              alt={project.logoAlt ?? orgName}
              loading="lazy"
              decoding="async"
              className={cn("w-full h-full block", project.logoContain ? "object-contain" : "object-cover")}
            />
          ) : (
            project.logoArtworkId && <ArtworkPreview id={project.logoArtworkId} />
          )}
        </div>
        <div className="flex items-center gap-2">
          <h2
            className="font-display font-extrabold tracking-[-0.02em] text-[var(--accent)] leading-[1.15]"
            style={{ fontSize: "clamp(1.45rem, 2.8vw, 1.95rem)" }}
          >
            {project.orgKey ? <TranslatableText>{orgName}</TranslatableText> : orgName}
          </h2>
          <span className="text-[1.1rem] font-bold text-[var(--ink)] opacity-70" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[0.85rem] text-[var(--text-secondary)]">
        <TranslatableText>{t(project.roleKey)}</TranslatableText>
        <strong className="text-[var(--ink)] font-bold">{project.year}</strong>
        <Badge variant="meta">
          <TranslatableText>{t(project.tagKey)}</TranslatableText>
        </Badge>
        {project.externalUrl && (
          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent)] text-[0.78rem] font-bold transition hover:bg-[var(--accent)] hover:text-[#FCF6D4]"
          >
            <TranslatableText>{t(project.externalLabelKey ?? "web.viewFigma")}</TranslatableText>
            <span aria-hidden="true">↗</span>
          </a>
        )}
        {project.secondaryExternalUrl && (
          <a
            href={project.secondaryExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--ink)] text-[0.78rem] font-bold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <TranslatableText>{t(project.secondaryExternalLabelKey ?? "web.viewProto")}</TranslatableText>
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>

      <div className="flex flex-col gap-[5px]">
        <h3 className="font-display text-[1.08rem] font-extrabold text-[var(--accent)]">
          <TranslatableText>{t(project.subKey)}</TranslatableText>
        </h3>
        <p className="max-w-[680px] text-[0.9rem] text-[var(--text-secondary)]">
          <TranslatableText lines={2}>{t(project.descKey)}</TranslatableText>
        </p>
      </div>

      {project.figmaEmbed && <FigmaEmbedViewer embed={project.figmaEmbed} title={orgName} />}

      {project.showcaseType === "single" && project.singleSlide ? (
        <div className="flex flex-col gap-3">
          <div
            className="relative w-full aspect-[16/8.2] rounded-[18px] overflow-hidden border border-[var(--border)] shadow-[var(--shadow-sm)] bg-[var(--bg-surface)] cursor-zoom-in group"
            role="button"
            tabIndex={0}
            aria-label={t(project.singleSlide.capKey)}
            onClick={(e) => onSelectSlide(project.singleSlide!, e.currentTarget)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectSlide(project.singleSlide!, e.currentTarget);
              }
            }}
          >
            {project.singleSlide.imageSrc && (
              <img
                src={project.singleSlide.imageSrc}
                alt={project.singleSlide.imageAlt ?? t(project.singleSlide.capKey)}
                loading="lazy"
                decoding="async"
                className="w-full h-full block object-cover object-top transition-transform duration-400 group-hover:scale-[1.015]"
              />
            )}
          </div>
          <div className="flex flex-col gap-0.5 px-0.5">
            <span className="text-[0.86rem] font-bold text-[var(--ink)]">
              <TranslatableText>{t(project.singleSlide.capKey)}</TranslatableText>
            </span>
            <span className="text-[0.8rem] text-[var(--text-secondary)]">
              <TranslatableText>{t(project.singleSlide.descKey)}</TranslatableText>
            </span>
          </div>
        </div>
      ) : project.showcaseType === "dual" && project.dualPanels ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {project.dualPanels.map((panel) => (
            <PanelCarousel key={panel.labelKey} panel={panel} onSelectSlide={onSelectSlide} />
          ))}
        </div>
      ) : (
        project.stripSlides && (
          <StripCarousel slides={project.stripSlides} onSelectSlide={onSelectSlide} />
        )
      )}
    </m.article>
  );
}
