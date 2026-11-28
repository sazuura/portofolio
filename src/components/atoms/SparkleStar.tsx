import { useId } from "react";
import { cn } from "../../utils/cn";

export interface SparkleStarProps {
  className?: string;
  gradientColors?: [string, string];
}

export function SparkleStar({ className, gradientColors }: SparkleStarProps) {
  const gradId = useId();
  const path = "M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z";

  if (gradientColors) {
    return (
      <svg className={cn("sparkle-grad", className)} viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={gradientColors[0]} />
            <stop offset="100%" stopColor={gradientColors[1]} />
          </linearGradient>
        </defs>
        <path d={path} fill={`url(#${gradId})`} />
      </svg>
    );
  }

  return (
    <svg className={cn("hero-star", className)} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}
