import { useLanguage } from "../../hooks/useLanguage";
import type { VideoItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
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
  const isVerticalLocal = Boolean(video?.videoSrc && (video.format === "9:16" || video.format === "3:4"));
  const actionUrl = video?.youtubeUrl ?? video?.externalUrl;
  const actionLabel = video?.externalLabelKey
    ? t(video.externalLabelKey)
    : video?.externalUrl
      ? t("video.watchFb")
      : t("video.watchYt");

  return (
    <ModalFrame
      id="videoModal"
      closeBtnId="videoModalClose"
      labelledBy="videoModalTitle"
      variant="video"
      isOpen={video !== null}
      onClose={onClose}
    >
      <div
        className={cn(
          "relative w-full bg-[#141416] border-b border-[var(--border)] overflow-hidden [&_svg]:w-full [&_svg]:h-full",
          isVerticalLocal ? "h-[min(64vh,520px)]" : "aspect-video"
        )}
        id="videoModalPlayer"
      >
        {video && embedSrc ? (
          <iframe
            src={embedSrc}
            title={title || "Video Player"}
            className="w-full h-full border-0 block"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : video && video.videoSrc ? (
          <video
            src={video.videoSrc}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain block bg-[#141416]"
          />
        ) : (
          video && (
            <>
              {ytThumb ? (
                <img src={ytThumb.primary} alt={title} className="w-full h-full object-cover block" />
              ) : (
                video.artworkId && <ArtworkPreview id={video.artworkId} />
              )}
              <div className="absolute inset-0 bg-[#141416]/65 flex flex-col items-center justify-center gap-3 p-6 text-center text-[#FCF6D4]">
                {video.externalUrl ? (
                  <>
                    <a
                      href={video.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={actionLabel}
                      className="w-14 h-14 rounded-full bg-[var(--accent)]/95 border border-[#FCF6D4]/30 grid place-items-center text-[#FCF6D4] transition hover:scale-105"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="8,5 19,12 8,19" />
                      </svg>
                    </a>
                    <p className="max-w-[430px] text-[0.9rem] font-semibold">
                      {t("video.externalHint")}
                    </p>
                    <Button
                      variant="ghost"
                      href={video.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-[7px] px-4 py-2 rounded-full bg-[var(--accent)] text-[#FCF6D4] text-[0.8rem] font-bold transition hover:bg-[var(--ink-mahogany)]"
                    >
                      {actionLabel}
                    </Button>
                  </>
                ) : (
                  <>
                    <div
                      className="w-14 h-14 rounded-full bg-[#A8554A]/90 grid place-items-center text-[#FCF6D4]"
                      aria-hidden="true"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="8,5 19,12 8,19" />
                      </svg>
                    </div>
                    <p className="max-w-[420px] text-[0.9rem] font-semibold">
                      {t("video.placeholderHint")}
                    </p>
                  </>
                )}
              </div>
            </>
          )
        )}
      </div>

      <div className="px-6 pt-5 pb-6 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <span
            className="text-[0.72rem] font-extrabold tracking-[0.1em] uppercase text-[var(--accent)]"
            id="videoModalCat"
          >
            {category}
          </span>
        </div>
        <h3 className="font-display text-[1.32rem] font-extrabold text-[var(--ink)] leading-[1.25]" id="videoModalTitle">
          {title}
        </h3>
        <p className="text-[0.9rem] text-[var(--text-secondary)]" id="videoModalDesc">
          {desc}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-[7px]" id="videoModalTools">
            {video?.tools.map((tool) => (
              <Badge key={tool} variant="tool">
                {tool}
              </Badge>
            ))}
          </div>

          {actionUrl && (
            <Button
              variant="ghost"
              id="videoModalYoutube"
              href={actionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[7px] px-4 py-2 rounded-full bg-[var(--accent)] text-[#FCF6D4] text-[0.78rem] font-bold transition hover:bg-[var(--ink-mahogany)]"
            >
              {actionLabel}
            </Button>
          )}
        </div>
      </div>
    </ModalFrame>
  );
}
