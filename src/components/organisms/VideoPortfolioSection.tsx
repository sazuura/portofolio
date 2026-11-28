import { Fragment } from "react";
import { m } from "motion/react";
import { VIDEO_FILTER_OPTIONS } from "../../data/videos";
import { useLanguage } from "../../hooks/useLanguage";
import { useVideoPortfolio } from "../../hooks/useVideoPortfolio";
import { cn } from "../../utils/cn";
import { Badge } from "../atoms/Badge";
import { Divider } from "../atoms/Divider";
import { TranslatableText } from "../atoms/TranslatableText";
import { VideoCard } from "../molecules/VideoCard";
import { VideoPlayerModal } from "./VideoPlayerModal";

export function VideoPortfolioSection() {
  const { t } = useLanguage();
  const {
    filter,
    setFilter,
    visibleSections,
    activeVideo,
    openVideo,
    closeVideo
  } = useVideoPortfolio();

  return (
    <div className="w-full max-w-[1120px] mx-auto px-6 pt-9 pb-[76px] flex flex-col gap-9">
      <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter kategori video">
        {VIDEO_FILTER_OPTIONS.map((opt) => {
          const isActive = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={cn(
                "relative px-[18px] py-2 rounded-full border text-[0.82rem] font-bold shadow-[var(--shadow-sm)] overflow-hidden transition-colors",
                isActive
                  ? "active border-[var(--accent)] text-[#FCF6D4]"
                  : "border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              )}
              aria-pressed={isActive}
              onClick={() => setFilter(opt.id)}
            >
              {isActive && (
                <m.span
                  layoutId="videoFilterBg"
                  className="absolute inset-0 rounded-full bg-[var(--accent)] z-0"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className="relative z-[1]">
                <TranslatableText>{t(opt.labelKey)}</TranslatableText>
              </span>
            </button>
          );
        })}
      </div>

      {visibleSections.map((section, idx) => (
        <Fragment key={section.id}>
          <m.section
            className="flex flex-col gap-5"
            data-video-section={section.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2.5">
              <div className="inline-flex items-center gap-2.5">
                <h2
                  className="font-display font-extrabold tracking-[-0.02em] text-[var(--ink)]"
                  style={{ fontSize: "clamp(1.32rem, 2.5vw, 1.72rem)" }}
                >
                  <TranslatableText>{t(section.titleKey)}</TranslatableText>
                </h2>
                <Badge variant="count">
                  <TranslatableText>{t(section.countKey)}</TranslatableText>
                </Badge>
              </div>
              <p className="text-[0.86rem] text-[var(--text-secondary)]">
                <TranslatableText>{t(section.descKey)}</TranslatableText>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-[26px]">
              {section.videos.map((video) => (
                <VideoCard key={video.id} video={video} onSelect={openVideo} />
              ))}
            </div>
          </m.section>

          {filter === "all" && idx < visibleSections.length - 1 && (
            <Divider className="video-section-divider" />
          )}
        </Fragment>
      ))}

      <VideoPlayerModal video={activeVideo} onClose={closeVideo} />
    </div>
  );
}
