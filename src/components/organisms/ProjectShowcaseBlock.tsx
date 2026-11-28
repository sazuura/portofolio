import { motion } from "motion/react";
import { useLanguage } from "../../hooks/useLanguage";
import type { ProjectBlockConfig, SlideItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { Badge } from "../atoms/Badge";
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
    <motion.article
      className="project-block"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45 }}
    >
      <div className="project-org-head">
        <div className={cn("org-logo", project.logoContain && "org-logo--contain")}>
          {project.logoSrc ? (
            <img src={project.logoSrc} alt={project.logoAlt ?? orgName} />
          ) : (
            project.logoArtworkId && <ArtworkPreview id={project.logoArtworkId} />
          )}
        </div>
        <div className="org-title-wrap">
          <h2 className="org-title">{orgName}</h2>
          <span className="org-arrow" aria-hidden="true">
            ↗
          </span>
        </div>
      </div>

      <div className="project-meta">
        <span>{t(project.roleKey)}</span>
        <strong>{project.year}</strong>
        <Badge variant="meta">{t(project.tagKey)}</Badge>
      </div>

      <div className="subproject-head">
        <h3 className="subproject-title">
          <span className="dot-gold dot-gold--sm" aria-hidden="true" />
          <span>{t(project.subKey)}</span>
        </h3>
        <p className="subproject-desc">{t(project.descKey)}</p>
      </div>

      {project.showcaseType === "dual" && project.dualPanels ? (
        <div className="dual-showcase">
          {project.dualPanels.map((panel) => (
            <PanelCarousel
              key={panel.labelKey}
              panel={panel}
              onSelectSlide={onSelectSlide}
            />
          ))}
        </div>
      ) : (
        project.stripSlides && (
          <StripCarousel
            slides={project.stripSlides}
            onSelectSlide={onSelectSlide}
          />
        )
      )}
    </motion.article>
  );
}
