import { useRef, useState } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import type { SlideItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { IconButton } from "../atoms/IconButton";
import { TranslatableText } from "../atoms/TranslatableText";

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
    <div
      className="strip-carousel relative rounded-[26px] py-6 border border-[var(--border)] shadow-[var(--shadow-md)] overflow-hidden"
      style={{ background: "linear-gradient(180deg, rgba(40, 26, 24, 0.86) 0%, rgba(46, 45, 42, 0.72) 100%)" }}
    >
      <div
        className="strip-track flex items-stretch gap-4 overflow-x-auto scroll-smooth py-1.5 px-14"
        ref={trackRef}
      >
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            className={cn(
              "flex-[0_0_215px] md:flex-[0_0_250px] rounded-[18px] overflow-hidden bg-[var(--bg-page)] border-[1.5px] shadow-[0_10px_24px_rgba(0,0,0,0.26)] cursor-zoom-in flex flex-col text-left transition duration-200 hover:-translate-y-1 hover:border-[#FCF6D4]",
              idx === activeIdx
                ? "-translate-y-1 border-[#FCF6D4]"
                : "border-[#FCF6D4]/20"
            )}
            onClick={(e) => {
              setActiveIdx(idx);
              onSelectSlide(slide, e.currentTarget);
            }}
          >
            <div className="w-full aspect-[4/5] overflow-hidden [&_svg]:w-full [&_svg]:h-full">
              {slide.imageSrc ? (
                <img
                  src={slide.imageSrc}
                  alt={slide.imageAlt ?? t(slide.capKey)}
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "w-full h-full block object-cover",
                    slide.imagePosition === "center" ? "object-center" : "object-[center_22%]"
                  )}
                />
              ) : (
                slide.artworkId && <ArtworkPreview id={slide.artworkId} />
              )}
            </div>
            <div className="px-[13px] py-[11px] bg-[var(--bg-page)] border-t border-[var(--border)]">
              <span className="font-display block text-[0.84rem] font-bold text-[var(--ink)] leading-[1.25]">
                <TranslatableText>{t(slide.capKey)}</TranslatableText>
              </span>
              {slide.subText && (
                <span className="block text-[0.72rem] text-[var(--text-secondary)] mt-0.5">
                  {slide.subText}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      <IconButton
        variant="carousel"
        className="left-3"
        aria-label="Geser kiri"
        onClick={() => focusIndex(activeIdx - 1)}
      >
        ‹
      </IconButton>
      <IconButton
        variant="carousel"
        className="right-3"
        aria-label="Geser kanan"
        onClick={() => focusIndex(activeIdx + 1)}
      >
        ›
      </IconButton>
    </div>
  );
}
