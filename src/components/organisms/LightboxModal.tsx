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
      <div className="lightbox-media" id="lightboxMedia">
        {slide?.imageSrc ? (
          <img src={slide.imageSrc} alt={slide.imageAlt ?? title} />
        ) : (
          slide?.artworkId && <ArtworkPreview id={slide.artworkId} />
        )}
      </div>
      <div className="lightbox-body">
        <h3 className="lightbox-title" id="lightboxTitle">
          {title}
        </h3>
        <p className="lightbox-desc" id="lightboxDesc">
          {desc}
        </p>
      </div>
    </ModalFrame>
  );
}
