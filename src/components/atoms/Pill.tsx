import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

export type PillVariant = "primary" | "secondary" | "role" | "name";

export interface PillProps {
  variant?: PillVariant;
  className?: string;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<PillVariant, string> = {
  primary: "interest-chip interest-chip--primary",
  secondary: "interest-chip interest-chip--secondary",
  role: "hero-role-tag",
  name: "hero-name-pill"
};

export function Pill({ variant = "primary", className, children }: PillProps) {
  return <span className={cn(VARIANT_CLASSES[variant], className)}>{children}</span>;
}
