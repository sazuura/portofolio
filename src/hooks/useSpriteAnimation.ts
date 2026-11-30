import { useEffect, useMemo, useState } from "react";
import type { CharacterAnimationState } from "../types/portfolio";

function resolveReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useSpriteAnimation(animations: CharacterAnimationState[]) {
  const [activeStateId, setActiveStateId] = useState<CharacterAnimationState["id"]>(
    () => animations[0]?.id ?? "idle"
  );
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !resolveReducedMotion());

  const activeAnim = useMemo(
    () => animations.find((item) => item.id === activeStateId) ?? animations[0],
    [animations, activeStateId]
  );

  const frameCount = activeAnim?.frames.length ?? 0;
  const durationMs = activeAnim?.frameDurationMs ?? 150;

  useEffect(() => {
    if (!isPlaying || frameCount <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frameCount);
    }, durationMs);

    return () => {
      window.clearInterval(timer);
    };
  }, [isPlaying, frameCount, durationMs]);

  const selectState = (stateId: CharacterAnimationState["id"]) => {
    setActiveStateId(stateId);
    setFrameIndex(0);
  };

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  const safeFrameIndex = frameCount > 0 ? frameIndex % frameCount : 0;

  return {
    activeAnim,
    activeStateId: activeAnim?.id ?? activeStateId,
    frameIndex: safeFrameIndex,
    isPlaying,
    selectState,
    togglePlay
  };
}
