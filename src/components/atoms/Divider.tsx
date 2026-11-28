import type { CSSProperties } from "react";
import { cn } from "../../utils/cn";

export interface DividerProps {
  container?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Divider({ container = false, className, style }: DividerProps) {
  const line = (
    <div
      className={cn("w-full h-px bg-[var(--border)]", className)}
      style={style}
      aria-hidden="true"
    />
  );

  if (container) {
    return <div className="relative z-[1] w-full max-w-[1120px] mx-auto px-6">{line}</div>;
  }
  return line;
}
