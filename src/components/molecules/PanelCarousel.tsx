import { AnimatePresence, motion } from "motion/react";
import { useCarousel } from "../../hooks/useCarousel";
import { useLanguage } from "../../hooks/useLanguage";
import type { PanelShowcaseConfig, SlideItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { IconButton } from "../atoms/IconButton";

export interface PanelCarouselProps {
  panel: PanelShowcaseConfig;
  onSelectSlide: (slide: SlideItem, triggerEl: HTMLElement) => void;
}

export function PanelCarousel({ panel, onSelectSlide }: PanelCarouselProps) {
  const { t } = useLanguage();
  const { index, prev, next, goTo } = useCarousel(panel.slides.length);
  const activeSlide = panel.slides[index];

  return (
    <div className="panel-carousel">
      <div className="panel-label-row">
        <span className="panel-label">{t(panel.labelKey)}</span>
        <span className="panel-label-line" aria-hidden="true" />
      </div>

      <div className="panel-stage">
        <div className="panel-slides">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              className="panel-slide"
              role="button"
              tabIndex={0}
              aria-label={t(activeSlide.capKey)}
              initial={{ opacity: 0.4, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => onSelectSlide(activeSlide, e.currentTarget)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectSlide(activeSlide, e.currentTarget);
                }
              }}
            >
              {activeSlide.imageSrc ? (
                <img src={activeSlide.imageSrc} alt={activeSlide.imageAlt ?? t(activeSlide.capKey)} />
              ) : (
                activeSlide.artworkId && <ArtworkPreview id={activeSlide.artworkId} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <IconButton
          variant="carousel"
          className="carousel-arrow--prev"
          aria-label="Slide sebelumnya"
          onClick={prev}
        >
          ‹
        </IconButton>
        <IconButton
          variant="carousel"
          className="carousel-arrow--next"
          aria-label="Slide berikutnya"
          onClick={next}
        >
          ›
        </IconButton>
      </div>

      <div className="panel-footer">
        <span className="panel-caption">{t(activeSlide.capKey)}</span>
        <div className="panel-dots" role="tablist" aria-label="Indikator slide">
          {panel.slides.map((slide, slideIdx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={slideIdx === index}
              aria-label={`Slide ${slideIdx + 1}`}
              className={cn("panel-dot", slideIdx === index && "is-active")}
              onClick={() => goTo(slideIdx)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
