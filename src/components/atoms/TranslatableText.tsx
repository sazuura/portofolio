import type { ReactNode } from "react";

export interface TranslatableTextProps {
  children: ReactNode;
  lines?: number;
  className?: string;
}

export function TranslatableText({ children, className }: TranslatableTextProps) {
  return className ? <span className={className}>{children}</span> : <>{children}</>;
}
