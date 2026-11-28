import { useId } from "react";
import { cn } from "../../utils/cn";

export type StarMotionVariant = "float" | "spin" | "drift" | "pulse" | "orbit";

const MOTION_CLASS: Record<StarMotionVariant, string> = {
  float: "star-motion-float",
  spin: "star-motion-spin",
  drift: "star-motion-drift",
  pulse: "star-motion-pulse",
  orbit: "star-motion-orbit"
};

export interface SparkleStarProps {
  className?: string;
  gradientColors?: [string, string];
  motionVariant?: StarMotionVariant;
}

export function SparkleStar({
  className,
  gradientColors,
  motionVariant = "float"
}: SparkleStarProps) {
  const gradId = useId();
  const path = "M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2Z";
  const motionClass = MOTION_CLASS[motionVariant];

  if (gradientColors) {
    return (
      <svg
        className={cn(
          "block absolute z-[3] pointer-events-none drop-shadow-[0_5px_10px_rgba(40,26,24,0.14)]",
          motionClass,
          className
        )}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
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
    <svg
      className={cn("block absolute pointer-events-none", motionClass, className)}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
