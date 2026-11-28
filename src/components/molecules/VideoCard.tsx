import { useState, type MouseEvent } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import type { VideoItem } from "../../types/portfolio";
import { getYouTubeThumbnails } from "../../utils/youtube";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { Badge } from "../atoms/Badge";

export interface VideoCardProps {
  video: VideoItem;
  onSelect: (video: VideoItem, triggerEl: HTMLElement) => void;
}

export function VideoCard({ video, onSelect }: VideoCardProps) {
  const { t } = useLanguage();
  const title = t(video.titleKey);
  const badgeLabel = video.badgeKey ? t(video.badgeKey) : video.badgeText;
  const ytThumbs = video.youtubeId ? getYouTubeThumbnails(video.youtubeId) : null;
  const [thumbSrc, setThumbSrc] = useState<string | undefined>(ytThumbs?.primary);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onSelect(video, event.currentTarget);
  };

  return (
    <button
      type="button"
      className="video-card"
      data-video-card
      onClick={handleClick}
      aria-label={title}
    >
      <div className="video-thumb">
        {thumbSrc ? (
          <img
            src={thumbSrc}
            alt={title}
            onError={() => {
              if (ytThumbs && thumbSrc !== ytThumbs.fallback) {
                setThumbSrc(ytThumbs.fallback);
              }
            }}
          />
        ) : (
          video.artworkId && <ArtworkPreview id={video.artworkId} />
        )}

        {badgeLabel && (
          <Badge variant={video.badgeVariant === "youtube" ? "video-yt" : "video"}>
            {badgeLabel}
          </Badge>
        )}

        <Badge variant="format">{video.format}</Badge>

        <span className="video-play-btn" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="8,5 19,12 8,19" />
          </svg>
        </span>
      </div>
      <div className="video-card-meta">
        <h3 className="video-card-title">{title}</h3>
        <span className="video-card-sub">{t(video.subKey)}</span>
      </div>
    </button>
  );
}
