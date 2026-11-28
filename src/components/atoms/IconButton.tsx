import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";

export type IconButtonVariant = "theme" | "hamburger" | "carousel" | "close";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: IconButtonVariant;
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  theme:
    "w-[34px] h-[34px] rounded-full border border-[var(--border)] bg-[var(--bg-surface)] grid place-items-center text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] hover:-translate-y-px [&_svg]:w-4 [&_svg]:h-4",
  hamburger:
    "md:hidden w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] grid place-items-center text-[var(--ink)]",
  carousel:
    "absolute top-1/2 -translate-y-1/2 z-[5] w-9 h-9 rounded-full bg-[var(--ink)] text-[#FCF6D4] dark:bg-[var(--accent)] dark:text-[#141416] grid place-items-center text-base font-bold shadow-[0_6px_16px_rgba(20,20,22,0.24)] transition hover:bg-[var(--accent)] hover:scale-[1.06] dark:hover:bg-[var(--bg-butter)] dark:hover:text-[#FCF6D4]",
  close:
    "w-[34px] h-[34px] rounded-full bg-[var(--bg-page)] border border-[var(--border)] grid place-items-center text-[var(--ink)] z-10"
};

export function IconButton({
  variant,
  className,
  type = "button",
  children,
  ...rest
}: IconButtonProps) {
  return (
    <button type={type} className={cn(VARIANT_CLASSES[variant], className)} {...rest}>
      {children}
    </button>
  );
}
