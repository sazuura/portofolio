import { cn } from "../../utils/cn";

export interface SectionKickerProps {
  label: string;
  variant?: "profile" | "section" | "page";
  className?: string;
}

export function SectionKicker({
  label,
  variant = "profile",
  className
}: SectionKickerProps) {
  if (variant === "section") {
    return <span className={cn("section-kicker", className)}>{label}</span>;
  }

  return (
    <div className={cn(variant === "page" ? "page-kicker" : "profile-kicker", className)}>
      <span className="dot-kicker" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
