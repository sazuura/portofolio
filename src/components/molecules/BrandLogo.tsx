import { Link } from "react-router-dom";

export function BrandLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/#hero"
      className="group inline-flex items-center gap-[11px] font-bold"
      aria-label="Salma Az Zahra Portofolio Home"
      onClick={onClick}
    >
      <span className="w-[34px] h-[34px] rounded-full bg-[var(--ink)] text-[var(--bg-page)] dark:text-[#141416] grid place-items-center text-[0.78rem] font-extrabold tracking-[0.03em] shrink-0 transition group-hover:bg-[var(--accent)] group-hover:text-[#FCF6D4] group-hover:scale-[1.06]">
        SA
      </span>
      <span className="font-display text-[var(--accent)] text-[0.98rem] font-bold tracking-[-0.01em]">
        Salma Az Zahra
      </span>
    </Link>
  );
}
