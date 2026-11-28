import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export interface ContactLinkCardProps {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
}

export function ContactLinkCard({ href, label, value, icon }: ContactLinkCardProps) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-[18px] border border-[var(--border)] bg-[var(--bg-surface)] transition-all hover:border-[var(--accent)] hover:-translate-y-0.5 lg:flex-1"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className="w-9 h-9 rounded-full bg-[#A8554A]/15 text-[var(--accent)] grid place-items-center shrink-0"
          aria-hidden="true"
        >
          {icon}
        </span>
        <div className="min-w-0">
          <span className="block text-[0.68rem] font-bold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
            {label}
          </span>
          <span className="block text-[0.88rem] font-semibold text-[var(--ink)] break-words">
            {value}
          </span>
        </div>
      </div>

      <ArrowUpRight
        size={17}
        className="shrink-0 text-[var(--text-secondary)] transition-all duration-200 group-hover:text-[var(--accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
