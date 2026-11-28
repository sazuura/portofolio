import type { SkillItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";

function SkillBrandSvg({ svgKey }: { svgKey: NonNullable<SkillItem["svgKey"]> }) {
  switch (svgKey) {
    case "afterEffects":
      return (
        <svg viewBox="0 0 58 58" className="w-[58px] h-[58px] rounded-[14px] shadow-[0_4px_10px_rgba(40,26,24,0.08)] skill-tile-shadow transition-shadow duration-300" aria-hidden="true">
          <rect width="58" height="58" rx="14" fill="#00005B" />
          <text
            x="29"
            y="36"
            textAnchor="middle"
            fill="#9999FF"
            fontFamily="Manrope, sans-serif"
            fontSize="22"
            fontWeight="800"
          >
            Ae
          </text>
        </svg>
      );
    case "figma":
      return (
        <svg viewBox="0 0 58 58" className="w-[58px] h-[58px] rounded-[14px] shadow-[0_4px_10px_rgba(40,26,24,0.08)] skill-tile-shadow transition-shadow duration-300" aria-hidden="true">
          <rect width="58" height="58" rx="14" fill="#1E1E1E" />
          <path d="M23 13h6v10h-6a5 5 0 0 1 0-10Z" fill="#F24E1E" />
          <path d="M29 13h6a5 5 0 0 1 0 10h-6V13Z" fill="#FF7262" />
          <path d="M23 23h6v10h-6a5 5 0 0 1 0-10Z" fill="#A259FF" />
          <circle cx="34" cy="28" r="5" fill="#1ABCFE" />
          <path d="M23 33h6v5a5 5 0 1 1-6-5Z" fill="#0ACF83" />
        </svg>
      );
    case "inkscape":
      return (
        <svg viewBox="0 0 58 58" className="w-[58px] h-[58px] rounded-[14px] shadow-[0_4px_10px_rgba(40,26,24,0.08)] skill-tile-shadow transition-shadow duration-300" aria-hidden="true">
          <rect width="58" height="58" rx="14" fill="#FFFFFF" stroke="#E2E0DC" strokeWidth="1.2" />
          <path
            d="M29 10L45.5 26.8C47.8 29.1 45.2 32.5 41.2 32.8C38.6 33 38.2 35.3 40.5 36.8C42.4 38 40.2 41.2 36.6 40.5C33.4 39.8 32 42.6 30.2 45.2C28.8 47.2 26.2 46.8 25.5 44.3C24.8 41.8 22.8 40.8 19.6 41.2C16.8 41.5 15.8 38.4 18.2 36.6C20.2 35.1 19.2 33 16.5 32.5C12.8 31.8 10.6 28.8 12.8 26.5L29 10Z"
            fill="#111111"
          />
          <path
            d="M29 12.8L36.2 20.2L32.8 21.4L30.2 18.8L27.8 22.2L24.5 20.6L21.8 21.5L29 12.8Z"
            fill="#FFFFFF"
          />
          <circle cx="43.5" cy="40.5" r="2.2" fill="#111111" />
          <circle cx="15.5" cy="43.5" r="1.6" fill="#111111" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 58 58" className="w-[58px] h-[58px] rounded-[14px] shadow-[0_4px_10px_rgba(40,26,24,0.08)] skill-tile-shadow transition-shadow duration-300" aria-hidden="true">
          <rect width="58" height="58" rx="14" fill="#F7DF1E" />
          <text
            x="41"
            y="47"
            textAnchor="end"
            fill="#1E1E1E"
            fontFamily="Manrope, sans-serif"
            fontSize="22"
            fontWeight="800"
          >
            JS
          </text>
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 58 58" className="w-[58px] h-[58px] rounded-[14px] shadow-[0_4px_10px_rgba(40,26,24,0.08)] skill-tile-shadow transition-shadow duration-300" aria-hidden="true">
          <rect width="58" height="58" rx="14" fill="#0F172A" />
          <path
            d="M29 20c-4.5 0-7.3 2.2-8.4 6.7 1.7-2.2 3.7-3.1 6-2.5 1.3.3 2.2 1.3 3.2 2.3 1.6 1.6 3.5 3.5 7.6 3.5 4.5 0 7.3-2.2 8.4-6.7-1.7 2.2-3.7 3.1-6 2.5-1.3-.3-2.2-1.3-3.2-2.3-1.6-1.6-3.5-3.5-7.6-3.5Zm-8.4 10c-4.5 0-7.3 2.2-8.4 6.7 1.7-2.2 3.7-3.1 6-2.5 1.3.3 2.2 1.3 3.2 2.3 1.6 1.6 3.5 3.5 7.6 3.5 4.5 0 7.3-2.2 8.4-6.7-1.7 2.2-3.7 3.1-6 2.5-1.3-.3-2.2-1.3-3.2-2.3-1.6-1.6-3.5-3.5-7.6-3.5Z"
            fill="#38BDF8"
          />
        </svg>
      );
  }
}

export function SkillTile({
  skill,
  isDuplicate = false
}: {
  skill: SkillItem;
  isDuplicate?: boolean;
}) {
  return (
    <div className="skill-app w-[92px] shrink-0 flex flex-col items-center gap-[9px] text-center">
      {skill.imageSrc ? (
        <div
          className={cn(
            "skill-tile-shadow w-[58px] h-[58px] rounded-[14px] overflow-hidden grid place-items-center bg-white shadow-[0_4px_10px_rgba(40,26,24,0.08)] transition-shadow duration-300",
            skill.boxVariant && skill.boxVariant !== "default" && "border border-[#281A18]/[0.09]",
            skill.boxVariant === "contain" && "p-[5px]"
          )}
        >
          <img
            src={skill.imageSrc}
            alt={isDuplicate ? "" : skill.name}
            loading="lazy"
            decoding="async"
            className={cn(
              "w-full h-full block",
              skill.boxVariant === "contain" ? "object-contain" : "object-cover",
              skill.boxVariant === "capcut" && "scale-[1.09]"
            )}
          />
        </div>
      ) : (
        skill.svgKey && <SkillBrandSvg svgKey={skill.svgKey} />
      )}
      <span className="skill-app-name text-[0.76rem] font-semibold text-[var(--text-secondary)] leading-[1.2] whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );
}
