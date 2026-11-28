import { useLanguage } from "../../hooks/useLanguage";
import type { VideoItem } from "../../types/portfolio";
import { buildYouTubeEmbedUrl, getYouTubeThumbnails } from "../../utils/youtube";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { ModalFrame } from "../molecules/ModalFrame";

export interface VideoPlayerModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ video, onClose }: VideoPlayerModalProps) {
  const { t } = useLanguage();
  const title = video ? t(video.titleKey) : "";
  const category = video ? t(video.catKey) : "";
  const desc = video ? t(video.descKey) : "";
  const embedSrc = video?.embedUrl ? buildYouTubeEmbedUrl(video.embedUrl) : "";
  const ytThumb = video?.youtubeId ? getYouTubeThumbnails(video.youtubeId) : null;

  return (
    <ModalFrame
      id="videoModal"
      closeBtnId="videoModalClose"
      labelledBy="videoModalTitle"
      variant="video"
      isOpen={video !== null}
      onClose={onClose}
    >
      <div className="video-modal-player" id="videoModalPlayer">
        {video && embedSrc ? (
          <iframe
            src={embedSrc}
            title={title || "Video Player"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          video && (
            <>
              {ytThumb ? (
                <img src={ytThumb.primary} alt={title} />
              ) : (
                video.artworkId && <ArtworkPreview id={video.artworkId} />
              )}
              <div className="video-placeholder-overlay">
                <div className="video-placeholder-icon" aria-hidden="true">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="8,5 19,12 8,19" />
                  </svg>
                </div>
                <p className="video-placeholder-text">{t("video.placeholderHint")}</p>
              </div>
            </>
          )
        )}
      </div>

      <div className="video-modal-body">
        <div className="video-modal-head">
          <span className="video-modal-cat" id="videoModalCat">
            {category}
          </span>
        </div>
        <h3 className="video-modal-title" id="videoModalTitle">
          {title}
        </h3>
        <p className="video-modal-desc" id="videoModalDesc">
          {desc}
        </p>

        <div className="video-modal-foot">
          <div className="video-modal-tools" id="videoModalTools">
            {video?.tools.map((tool) => (
              <Badge key={tool} variant="tool">
                {tool}
              </Badge>
            ))}
          </div>

          {video?.youtubeUrl && (
            <Button
              variant="ghost"
              id="videoModalYoutube"
              href={video.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="video-yt-link"
            >
              {t("video.watchYt")}
            </Button>
          )}
        </div>
      </div>
    </ModalFrame>
  );
}
