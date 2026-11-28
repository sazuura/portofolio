import { useLanguage } from "../../hooks/useLanguage";
import type { SlideItem } from "../../types/portfolio";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { ModalFrame } from "../molecules/ModalFrame";

export interface LightboxModalProps {
  slide: SlideItem | null;
  onClose: () => void;
}

export function LightboxModal({ slide, onClose }: LightboxModalProps) {
  const { t } = useLanguage();
  const title = slide ? t(slide.capKey) : "";
  const desc = slide ? t(slide.descKey) : "";

  return (
    <ModalFrame
      id="lightboxModal"
      closeBtnId="lightboxClose"
      labelledBy="lightboxTitle"
      variant="lightbox"
      isOpen={slide !== null}
      onClose={onClose}
    >
      <div
        className="w-full aspect-[16/10] bg-[#141416] border-b border-[var(--border)] overflow-hidden grid place-items-center [&_svg]:w-full [&_svg]:h-full"
        id="lightboxMedia"
      >
        {slide?.imageSrc ? (
          <img
            src={slide.imageSrc}
            alt={slide.imageAlt ?? title}
            className="w-full h-full object-contain"
          />
        ) : (
          slide?.artworkId && <ArtworkPreview id={slide.artworkId} />
        )}
      </div>
      <div className="px-6 pt-5 pb-6">
        <h3 className="font-display text-[1.24rem] font-extrabold text-[var(--ink)] mb-1.5" id="lightboxTitle">
          {title}
        </h3>
        <p className="text-[0.9rem] text-[var(--text-secondary)]" id="lightboxDesc">
          {desc}
        </p>
      </div>
    </ModalFrame>
  );
}
