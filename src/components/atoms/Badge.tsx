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
  year: "px-4 py-[3px] rounded-full border-[1.4px] border-[var(--accent)] text-[0.8rem] font-bold text-[var(--accent)] tracking-[0.03em]",
  period:
    "mt-1 whitespace-nowrap text-[0.7rem] sm:text-[0.72rem] font-bold tracking-[0.04em] px-3 py-1 rounded-full bg-[var(--bg-butter)] text-[var(--ink-mahogany)]",
  meta: "px-3 py-1 rounded-full bg-[var(--bg-butter)] text-[var(--ink-mahogany)] border border-[var(--border)] text-[0.75rem] font-bold",
  tool: "text-[0.74rem] font-semibold px-[11px] py-1 rounded-full bg-[var(--bg-butter)] text-[var(--ink-mahogany)] border border-[var(--border)]",
  video:
    "video-badge absolute top-2.5 left-2.5 z-[3] inline-flex items-center gap-[5px] px-2.5 py-1 rounded-full bg-[#141416]/80 border border-[#FCF6D4]/25 text-[#FCF6D4] text-[0.7rem] font-bold",
  "video-yt":
    "video-badge video-badge--yt absolute top-2.5 left-2.5 z-[3] inline-flex items-center gap-[5px] px-2.5 py-1 rounded-full bg-[#A8554A]/95 border border-[#FCF6D4]/35 text-[#FCF6D4] text-[0.7rem] font-bold",
  format:
    "absolute bottom-2.5 right-2.5 z-[3] px-[9px] py-[3px] rounded-full bg-[#141416]/80 text-[#F2C09D] text-[0.68rem] font-bold tracking-[0.04em]",
  count:
    "px-[11px] py-[3px] rounded-full bg-[var(--bg-butter)] text-[var(--ink-mahogany)] border border-[var(--border)] text-[0.72rem] font-extrabold tracking-[0.04em]"
};

export function Badge({ variant = "meta", className, children }: BadgeProps) {
  return <span className={cn(VARIANT_CLASSES[variant], className)}>{children}</span>;
}
