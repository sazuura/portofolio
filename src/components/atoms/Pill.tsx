import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export type PillVariant = "primary" | "secondary" | "role" | "name";

export interface PillProps {
  variant?: PillVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<PillVariant, string> = {
  primary:
    "interest-chip interest-chip--primary px-3.5 py-1.5 sm:px-[18px] sm:py-2 rounded-full text-[0.76rem] sm:text-[0.8rem] font-bold tracking-[0.01em] transition-transform duration-200 hover:-translate-y-0.5",
  secondary:
    "interest-chip interest-chip--secondary px-3.5 py-1.5 sm:px-[18px] sm:py-2 rounded-full text-[0.76rem] sm:text-[0.8rem] font-bold tracking-[0.01em] transition-transform duration-200 hover:-translate-y-0.5",
  role: "inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-[18px] sm:py-[7px] rounded-full bg-[var(--bg-surface)] border border-[var(--border)] shadow-[var(--shadow-sm)] text-[0.74rem] sm:text-[0.84rem] font-bold text-[var(--accent)]",
  name: "inline-flex items-center px-3 py-1 sm:px-4 sm:py-[6px] rounded-full bg-[var(--bg-butter)] text-[var(--ink-mahogany)] text-[0.74rem] sm:text-[0.82rem] font-bold border border-[#C19E71]/25"
};

export function Pill({ variant = "primary", className, children }: PillProps) {
  return <span className={cn(VARIANT_CLASSES[variant], className)}>{children}</span>;
}
