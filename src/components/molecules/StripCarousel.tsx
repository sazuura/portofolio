import { useRef, useState } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import type { SlideItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { IconButton } from "../atoms/IconButton";

export interface StripCarouselProps {
  slides: SlideItem[];
  onSelectSlide: (slide: SlideItem, triggerEl: HTMLElement) => void;
}

export function StripCarousel({ slides, onSelectSlide }: StripCarouselProps) {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState<number>(() => Math.min(1, Math.max(0, slides.length - 1)));

  const focusIndex = (nextIdx: number) => {
    if (!slides.length) return;
    const wrapped = (nextIdx + slides.length) % slides.length;
    setActiveIdx(wrapped);
    const track = trackRef.current;
    const card = cardRefs.current[wrapped];
    if (track && card && typeof track.scrollTo === "function") {
      const offset = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, offset), behavior: "smooth" });
    }
  };

  return (
    <div className="strip-carousel">
      <div className="strip-track" ref={trackRef}>
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            className={cn("strip-card", idx === activeIdx && "is-active")}
            onClick={(e) => {
              setActiveIdx(idx);
              onSelectSlide(slide, e.currentTarget);
            }}
          >
            <div className="strip-thumb">
              {slide.imageSrc ? (
                <img src={slide.imageSrc} alt={slide.imageAlt ?? t(slide.capKey)} />
              ) : (
                slide.artworkId && <ArtworkPreview id={slide.artworkId} />
              )}
            </div>
            <div className="strip-cap">
              <span className="strip-cap-title">{t(slide.capKey)}</span>
              {slide.subText && <span className="strip-cap-sub">{slide.subText}</span>}
            </div>
          </button>
        ))}
      </div>

      <IconButton
        variant="carousel"
        className="carousel-arrow--prev"
        aria-label="Geser kiri"
        onClick={() => focusIndex(activeIdx - 1)}
      >
        ‹
      </IconButton>
      <IconButton
        variant="carousel"
        className="carousel-arrow--next"
        aria-label="Geser kanan"
        onClick={() => focusIndex(activeIdx + 1)}
      >
        ›
      </IconButton>
    </div>
  );
}
