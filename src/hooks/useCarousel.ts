import { useCallback, useState } from "react";

export function useCarousel(totalSlides: number, initialIndex = 0) {
  const safeTotal = Math.max(1, totalSlides);
  const [index, setIndex] = useState<number>(() => ((initialIndex % safeTotal) + safeTotal) % safeTotal);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % safeTotal);
  }, [safeTotal]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + safeTotal) % safeTotal);
  }, [safeTotal]);

  const goTo = useCallback(
    (target: number) => {
      setIndex(((target % safeTotal) + safeTotal) % safeTotal);
    },
    [safeTotal]
  );

  return { index, next, prev, goTo };
}
