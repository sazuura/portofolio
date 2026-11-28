import type { CSSProperties } from "react";
import { cn } from "../../utils/cn";

export interface DividerProps {
  container?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Divider({ container = false, className, style }: DividerProps) {
  const line = <div className={cn("section-divider", className)} style={style} aria-hidden="true" />;
  if (container) {
    return <div className="container">{line}</div>;
  }
  return line;
}
