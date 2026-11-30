import { AnimatePresence, m } from "motion/react";
import { useCarousel } from "../../hooks/useCarousel";
import { useLanguage } from "../../hooks/useLanguage";
import type { PanelShowcaseConfig, SlideItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { IconButton } from "../atoms/IconButton";
import { TranslatableText } from "../atoms/TranslatableText";

export interface PanelCarouselProps {
  panel: PanelShowcaseConfig;
  onSelectSlide: (slide: SlideItem, triggerEl: HTMLElement) => void;
}

export function PanelCarousel({ panel, onSelectSlide }: PanelCarouselProps) {
  const { t } = useLanguage();
  const { index, prev, next, goTo } = useCarousel(panel.slides.length);
  const activeSlide = panel.slides[index];

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center gap-3">
        <span className="text-[0.7rem] font-extrabold tracking-[0.14em] uppercase text-[var(--text-secondary)] whitespace-nowrap">
          <TranslatableText>{t(panel.labelKey)}</TranslatableText>
        </span>
        <span className="flex-1 h-px bg-[var(--border)]" aria-hidden="true" />
      </div>

      <div className="relative">
        <div className="panel-slides relative w-full aspect-[16/10] rounded-[18px] overflow-hidden border border-[var(--border)] shadow-[var(--shadow-sm)]">
          <AnimatePresence mode="wait">
            <m.div
              key={activeSlide.id}
              className="w-full h-full cursor-zoom-in [&_svg]:w-full [&_svg]:h-full"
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
                <img
                  src={activeSlide.imageSrc}
                  alt={activeSlide.imageAlt ?? t(activeSlide.capKey)}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "w-full h-full block object-cover",
                    activeSlide.imagePosition === "top" ? "object-top" : "object-center"
                  )}
                />
              ) : (
                activeSlide.artworkId && <ArtworkPreview id={activeSlide.artworkId} />
              )}
            </m.div>
          </AnimatePresence>
        </div>

        {panel.slides.length > 1 && (
          <>
            <IconButton
              variant="carousel"
              className="left-3 z-10"
              aria-label="Slide sebelumnya"
              onClick={prev}
            >
              ‹
            </IconButton>
            <IconButton
              variant="carousel"
              className="right-3 z-10"
              aria-label="Slide berikutnya"
              onClick={next}
            >
              ›
            </IconButton>
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.82rem] font-semibold text-[var(--ink)]">
          <TranslatableText>{t(activeSlide.capKey)}</TranslatableText>
        </span>
        {panel.slides.length > 1 && (
          <div className="inline-flex items-center gap-1.5" role="tablist" aria-label="Indikator slide">
            {panel.slides.map((slide, slideIdx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={slideIdx === index}
                aria-label={`Slide ${slideIdx + 1}`}
                className={cn(
                  "h-[7px] rounded-full transition-all duration-200",
                  slideIdx === index
                    ? "w-[18px] bg-[var(--accent)] border border-[var(--accent)]"
                    : "w-[7px] bg-[var(--border)] border border-[#281A18]/15"
                )}
                onClick={() => goTo(slideIdx)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
