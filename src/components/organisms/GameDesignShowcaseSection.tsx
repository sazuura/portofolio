import { AnimatePresence, m } from "motion/react";
import { useCarousel } from "../../hooks/useCarousel";
import { useLanguage } from "../../hooks/useLanguage";
import { useModal } from "../../hooks/useModal";
import type { GameShowcaseData, SlideItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { buildYouTubeEmbedUrl } from "../../utils/youtube";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { Divider } from "../atoms/Divider";
import { IconButton } from "../atoms/IconButton";
import { TranslatableText } from "../atoms/TranslatableText";
import { CharacterSpriteCard } from "../molecules/CharacterSpriteCard";
import { LightboxModal } from "./LightboxModal";

export function GameDesignShowcaseSection({ data }: { data: GameShowcaseData }) {
  const { t } = useLanguage();
  const { index, prev, next, goTo } = useCarousel(data.environments.length);
  const { selectedItem, open, close } = useModal<SlideItem>();

  const activeSlide = data.environments[index];
  const videoEmbedUrl = data.gameplayVideo.embedUrl
    ? buildYouTubeEmbedUrl(data.gameplayVideo.embedUrl)
    : "";

  return (
    <div className="w-full max-w-[1120px] mx-auto px-6 pt-10 pb-[72px] flex flex-col gap-11">
      {/* 1. Header & Video Gameplay YouTube (Paling Atas) */}
      <m.section
        className="flex flex-col gap-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36 }}
      >
        <div className="flex items-center gap-4">
          <div className="w-[58px] h-[58px] rounded-[14px] bg-white border border-[var(--border)] shadow-[var(--shadow-sm)] overflow-hidden grid place-items-center shrink-0 [&_svg]:w-full [&_svg]:h-full">
            <ArtworkPreview id={data.hero.logoArtworkId} />
          </div>
          <div className="flex items-center gap-2">
            <h2
              className="font-display font-extrabold tracking-[-0.02em] text-[var(--accent)] leading-[1.15]"
              style={{ fontSize: "clamp(1.45rem, 2.8vw, 1.95rem)" }}
            >
              <TranslatableText>{t(data.hero.orgKey)}</TranslatableText>
            </h2>
            <span className="text-[1.1rem] font-bold text-[var(--ink)] opacity-70" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-[0.85rem] text-[var(--text-secondary)]">
          <TranslatableText>{t(data.hero.roleKey)}</TranslatableText>
          <strong className="text-[var(--ink)] font-bold">{data.hero.year}</strong>
          <Badge variant="meta">
            <TranslatableText>{t(data.hero.tagKey)}</TranslatableText>
          </Badge>
        </div>

        <p className="max-w-[740px] text-[0.92rem] text-[var(--text-secondary)] leading-[1.7]">
          <TranslatableText lines={2}>{t(data.hero.descKey)}</TranslatableText>
        </p>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <span className="text-[0.72rem] font-extrabold tracking-[0.14em] uppercase text-[var(--accent)]">
              <TranslatableText>{t("game.video.kicker")}</TranslatableText>
            </span>
            {data.gameplayVideo.youtubeUrl && (
              <Button
                variant="ghost"
                href={data.gameplayVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.78rem] font-bold text-[var(--accent)] hover:underline"
              >
                {t("game.video.watchYt")} ↗
              </Button>
            )}
          </div>

          <div className="relative w-full aspect-video rounded-[20px] overflow-hidden border border-[var(--border)] shadow-[var(--shadow-md)] bg-[#141416]">
            {videoEmbedUrl ? (
              <iframe
                src={videoEmbedUrl}
                title={t(data.gameplayVideo.titleKey)}
                className="w-full h-full border-0 block"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={data.gameplayVideo.posterSrc}
                  alt={t(data.gameplayVideo.titleKey)}
                  className="w-full h-full object-cover block opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141416]/90 via-[#141416]/50 to-[#141416]/35 flex flex-col items-center justify-center gap-3 p-6 text-center">
                  <Badge variant="video-yt">
                    <TranslatableText>{t(data.gameplayVideo.badgeKey)}</TranslatableText>
                  </Badge>
                  <div
                    className="w-16 h-16 rounded-full bg-[var(--accent)]/95 border border-[#FCF6D4]/30 text-[#FCF6D4] grid place-items-center shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
                    aria-hidden="true"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="8,5 19,12 8,19" />
                    </svg>
                  </div>
                  <h3 className="font-display text-[1.1rem] sm:text-[1.28rem] font-extrabold text-[#FCF6D4]">
                    <TranslatableText>{t(data.gameplayVideo.titleKey)}</TranslatableText>
                  </h3>
                  <p className="max-w-[500px] text-[0.84rem] text-[#D9C3B0]">
                    <TranslatableText>{t(data.gameplayVideo.placeholderKey)}</TranslatableText>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </m.section>

      <Divider />

      {/* 2. Karakter & Animasi Sprite 2D (Alya & Hantu) */}
      <m.section
        className="flex flex-col gap-5"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.36 }}
      >
        <div className="flex flex-col gap-1.5">
          <span className="text-[0.72rem] font-extrabold tracking-[0.14em] uppercase text-[var(--accent)]">
            <TranslatableText>{t("game.chars.kicker")}</TranslatableText>
          </span>
          <h3 className="font-display text-[1.35rem] sm:text-[1.6rem] font-extrabold tracking-[-0.02em] text-[var(--ink)]">
            <TranslatableText>{t("game.chars.title")}</TranslatableText>
          </h3>
          <p className="max-w-[680px] text-[0.9rem] text-[var(--text-secondary)]">
            <TranslatableText>{t("game.chars.desc")}</TranslatableText>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.characters.map((character) => (
            <CharacterSpriteCard key={character.id} character={character} />
          ))}
        </div>
      </m.section>

      <Divider />

      {/* 3. Slide Tempat & Latar Kampus (Tanpa Frame Putih Luar) */}
      <m.section
        className="flex flex-col gap-5"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.36 }}
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="flex flex-col gap-1.5">
            <span className="text-[0.72rem] font-extrabold tracking-[0.14em] uppercase text-[var(--accent)]">
              <TranslatableText>{t("game.env.kicker")}</TranslatableText>
            </span>
            <h3 className="font-display text-[1.35rem] sm:text-[1.6rem] font-extrabold tracking-[-0.02em] text-[var(--ink)]">
              <TranslatableText>{t("game.env.title")}</TranslatableText>
            </h3>
            <p className="max-w-[680px] text-[0.9rem] text-[var(--text-secondary)]">
              <TranslatableText>{t("game.env.desc")}</TranslatableText>
            </p>
          </div>
          <Badge variant="count">
            {index + 1} / {data.environments.length}
          </Badge>
        </div>

        <div className="relative">
          <div className="panel-slides relative w-full aspect-video rounded-[20px] overflow-hidden border border-[var(--border)] shadow-[var(--shadow-md)] bg-[#141416]">
            <AnimatePresence mode="wait">
              <m.div
                key={activeSlide.id}
                className="w-full h-full cursor-zoom-in"
                role="button"
                tabIndex={0}
                aria-label={t(activeSlide.capKey)}
                initial={{ opacity: 0.45, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.22 }}
                onClick={(e) => open(activeSlide, e.currentTarget)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open(activeSlide, e.currentTarget);
                  }
                }}
              >
                {activeSlide.imageSrc && (
                  <img
                    src={activeSlide.imageSrc}
                    alt={activeSlide.imageAlt ?? t(activeSlide.capKey)}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full block object-cover"
                  />
                )}
              </m.div>
            </AnimatePresence>
          </div>

          <IconButton
            variant="carousel"
            className="left-3 z-10"
            aria-label="Latar sebelumnya"
            onClick={prev}
          >
            ‹
          </IconButton>
          <IconButton
            variant="carousel"
            className="right-3 z-10"
            aria-label="Latar berikutnya"
            onClick={next}
          >
            ›
          </IconButton>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div>
            <h4 className="font-display text-[1.04rem] font-extrabold text-[var(--ink)]">
              <TranslatableText>{t(activeSlide.capKey)}</TranslatableText>
            </h4>
            <p className="text-[0.86rem] text-[var(--text-secondary)]">
              <TranslatableText>{t(activeSlide.descKey)}</TranslatableText>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
          {data.environments.map((slide, slideIdx) => {
            const active = slideIdx === index;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(slideIdx)}
                aria-label={t(slide.capKey)}
                aria-pressed={active}
                className={cn(
                  "relative aspect-video rounded-[10px] overflow-hidden border transition-all",
                  active
                    ? "border-[var(--accent)] ring-2 ring-[var(--accent)]/35 scale-[1.02]"
                    : "border-[var(--border)] opacity-70 hover:opacity-100"
                )}
              >
                {slide.imageSrc && (
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt ?? t(slide.capKey)}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover block"
                  />
                )}
              </button>
            );
          })}
        </div>
      </m.section>

      <LightboxModal slide={selectedItem} onClose={close} />
    </div>
  );
}
