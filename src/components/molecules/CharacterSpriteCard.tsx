import { Pause, Play } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";
import { useSpriteAnimation } from "../../hooks/useSpriteAnimation";
import type { GameCharacterConfig } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { Badge } from "../atoms/Badge";
import { TranslatableText } from "../atoms/TranslatableText";

export function CharacterSpriteCard({ character }: { character: GameCharacterConfig }) {
  const { t } = useLanguage();
  const { activeAnim, activeStateId, frameIndex, isPlaying, selectState, togglePlay } =
    useSpriteAnimation(character.animations);

  const isHorror = character.stageTheme === "horror";
  const frames = activeAnim?.frames ?? [];

  return (
    <div className="rounded-[22px] border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-sm)] p-5 sm:p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h4 className="font-display text-[1.22rem] font-extrabold text-[var(--ink)]">
              {character.name}
            </h4>
            <Badge variant="meta">
              <TranslatableText>{t(character.roleKey)}</TranslatableText>
            </Badge>
          </div>
          <span className="text-[0.74rem] font-bold tracking-[0.06em] uppercase text-[var(--text-secondary)]">
            {frames.length} Frames · {activeAnim ? Math.round(1000 / activeAnim.frameDurationMs) : 0} FPS
          </span>
        </div>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? `Pause ${character.name}` : `Play ${character.name}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-page)] text-[0.75rem] font-bold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          <span>{isPlaying ? "Pause" : "Play"}</span>
        </button>
      </div>

      <div
        className={cn(
          "relative w-full h-[270px] sm:h-[300px] rounded-[16px] overflow-hidden border border-[var(--border)] flex items-center justify-center",
          isHorror
            ? "bg-gradient-to-b from-[#1B1F2E] via-[#252A3B] to-[#141416]"
            : "bg-gradient-to-b from-[#FCF6D4]/75 via-[#F2C09D]/30 to-[#C19E71]/20 dark:from-[#562B21]/45 dark:via-[#2E2D2A]/55 dark:to-[#141416]/75"
        )}
      >
        <div
          className={cn(
            "absolute bottom-5 w-[112px] h-4 rounded-full blur-[6px] pointer-events-none",
            isHorror ? "bg-black/60" : "bg-[#281A18]/20 dark:bg-black/45"
          )}
          aria-hidden="true"
        />

        {frames.map((src, idx) => (
          <img
            key={`${activeStateId}-${idx}`}
            src={src}
            alt={`${character.name} ${activeStateId} frame ${idx + 1}`}
            decoding="async"
            className={cn(
              "absolute inset-0 m-auto max-h-[215px] sm:max-h-[245px] w-auto object-contain select-none pointer-events-none",
              idx === frameIndex ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
            )}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={`Animasi ${character.name}`}>
        {character.animations.map((anim) => {
          const active = anim.id === activeStateId;
          return (
            <button
              key={anim.id}
              type="button"
              onClick={() => selectState(anim.id)}
              aria-pressed={active}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-[0.76rem] font-bold transition-colors border",
                active
                  ? "bg-[var(--accent)] text-[#FCF6D4] border-[var(--accent)]"
                  : "bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
              )}
            >
              <TranslatableText>{t(anim.labelKey)}</TranslatableText>
            </button>
          );
        })}
      </div>

      <p className="text-[0.86rem] text-[var(--text-secondary)] leading-[1.6]">
        <TranslatableText lines={2}>{t(character.descKey)}</TranslatableText>
      </p>
    </div>
  );
}
