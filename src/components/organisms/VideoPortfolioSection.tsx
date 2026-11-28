import { Fragment } from "react";
import { motion } from "motion/react";
import { VIDEO_FILTER_OPTIONS } from "../../data/videos";
import { useLanguage } from "../../hooks/useLanguage";
import { useVideoPortfolio } from "../../hooks/useVideoPortfolio";
import { cn } from "../../utils/cn";
import { Badge } from "../atoms/Badge";
import { Divider } from "../atoms/Divider";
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
    <div className="container video-portfolio-wrap">
      <div className="video-filter-bar" role="group" aria-label="Filter kategori video">
        {VIDEO_FILTER_OPTIONS.map((opt) => {
          const isActive = filter === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              className={cn("video-filter-btn", isActive && "active")}
              aria-pressed={isActive}
              onClick={() => setFilter(opt.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="videoFilterBg"
                  className="video-filter-pill-bg"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                />
              )}
              <span className="video-filter-label">{t(opt.labelKey)}</span>
            </button>
          );
        })}
      </div>

      {visibleSections.map((section, idx) => (
        <Fragment key={section.id}>
          <motion.section
            className="video-category-section"
            data-video-section={section.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="video-section-head">
              <div className="video-section-title-row">
                <span className="dot-gold dot-gold--sm" aria-hidden="true" />
                <h2 className="video-section-title">{t(section.titleKey)}</h2>
                <Badge variant="count">{t(section.countKey)}</Badge>
              </div>
              <p className="video-section-desc">{t(section.descKey)}</p>
            </div>

            <div className="video-grid">
              {section.videos.map((video) => (
                <VideoCard key={video.id} video={video} onSelect={openVideo} />
              ))}
            </div>
          </motion.section>

          {filter === "all" && idx < visibleSections.length - 1 && (
            <Divider className="video-section-divider" />
          )}
        </Fragment>
      ))}

      <VideoPlayerModal video={activeVideo} onClose={closeVideo} />
    </div>
  );
}
