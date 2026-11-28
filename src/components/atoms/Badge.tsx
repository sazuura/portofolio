import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export type BadgeVariant =
  | "year"
  | "period"
  | "meta"
  | "tool"
  | "video"
  | "video-yt"
  | "format"
  | "count";

export interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  year: "year-pill",
  period: "exp-period",
  meta: "meta-tag",
  tool: "tool-chip",
  video: "video-badge",
  "video-yt": "video-badge video-badge--yt",
  format: "video-format-pill",
  count: "video-count-pill"
};

export function Badge({ variant = "meta", className, children }: BadgeProps) {
  return <span className={cn(VARIANT_CLASSES[variant], className)}>{children}</span>;
}
