import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export interface SectionKickerProps {
  label: ReactNode;
  variant?: "profile" | "section" | "page";
  className?: string;
}

export function SectionKicker({
  label,
  variant = "profile",
  className
}: SectionKickerProps) {
  if (variant === "section") {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-2 text-[0.74rem] font-bold tracking-[0.14em] uppercase text-[var(--accent)] mb-1.5",
          className
        )}
      >
        {label}
      </span>
    );
  }

  return (
    <div
      className={cn(
        variant === "page"
          ? "inline-flex items-center gap-2 text-[0.72rem] font-extrabold tracking-[0.14em] uppercase text-[var(--accent)] mb-1"
          : "inline-flex items-center gap-2 text-[0.76rem] font-bold tracking-[0.12em] uppercase text-[var(--accent)] mb-2",
        className
      )}
    >
      <span
        className={cn(
          "rounded-full bg-[var(--accent-gold)] shrink-0",
          variant === "page" ? "w-[7px] h-[7px]" : "w-2 h-2"
        )}
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
