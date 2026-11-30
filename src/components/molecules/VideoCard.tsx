import { useState, type MouseEvent } from "react";
import { useLanguage } from "../../hooks/useLanguage";
import type { VideoItem } from "../../types/portfolio";
import { getYouTubeThumbnails } from "../../utils/youtube";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { Badge } from "../atoms/Badge";
import { TranslatableText } from "../atoms/TranslatableText";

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
      className="group flex flex-col gap-2.5 text-left outline-none"
      data-video-card
      onClick={handleClick}
      aria-label={title}
    >
      <div className="relative w-full aspect-video rounded-[16px] overflow-hidden border border-[var(--border)] shadow-[var(--shadow-sm)] bg-[#141416] transition group-hover:border-[var(--accent-coral)] group-hover:shadow-[var(--shadow-md)] group-focus-visible:border-[var(--accent-coral)]">
        {thumbSrc ? (
          <img
            src={thumbSrc}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full block object-cover transition-transform duration-400 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
            onError={() => {
              if (ytThumbs && thumbSrc !== ytThumbs.fallback) {
                setThumbSrc(ytThumbs.fallback);
              }
            }}
          />
        ) : video.videoSrc ? (
          <video
            src={`${video.videoSrc}#t=${video.posterTimeSec ?? 1}`}
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="w-full h-full block object-cover object-center transition-transform duration-400 group-hover:scale-[1.03] group-focus-visible:scale-[1.03]"
          />
        ) : (
          video.artworkId && (
            <div className="w-full h-full [&_svg]:w-full [&_svg]:h-full [&_svg]:transition-transform [&_svg]:duration-400 group-hover:[&_svg]:scale-[1.03]">
              <ArtworkPreview id={video.artworkId} />
            </div>
          )
        )}

        {badgeLabel && (
          <Badge variant={video.badgeVariant === "youtube" ? "video-yt" : "video"}>
            {badgeLabel}
          </Badge>
        )}

        <Badge variant="format">{video.format}</Badge>

        <span
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[3] w-14 h-[38px] rounded-[11px] bg-[#141416]/85 border border-[#FCF6D4]/25 text-[#FCF6D4] grid place-items-center shadow-[0_8px_20px_rgba(0,0,0,0.35)] transition group-hover:bg-[var(--accent)] group-hover:scale-[1.08] group-focus-visible:bg-[var(--accent)] group-focus-visible:scale-[1.08]"
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="8,5 19,12 8,19" />
          </svg>
        </span>
      </div>
      <div className="flex flex-col gap-0.5 px-0.5">
        <h3 className="font-display text-[0.96rem] font-bold text-[var(--ink)] leading-[1.3]">
          <TranslatableText>{title}</TranslatableText>
        </h3>
        <span className="text-[0.78rem] text-[var(--text-secondary)]">
          <TranslatableText>{t(video.subKey)}</TranslatableText>
        </span>
      </div>
    </button>
  );
}
