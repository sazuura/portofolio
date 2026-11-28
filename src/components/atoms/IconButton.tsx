import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cn } from "../../utils/cn";

export type IconButtonVariant = "theme" | "hamburger" | "carousel" | "close";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: IconButtonVariant;
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

const VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  theme: "theme-btn",
  hamburger: "hamburger-btn",
  carousel: "carousel-arrow",
  close: "lightbox-close"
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
