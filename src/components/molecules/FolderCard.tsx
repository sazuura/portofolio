import { Link } from "react-router-dom";
import { useLanguage } from "../../hooks/useLanguage";
import type { FolderItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";
import { TranslatableText } from "../atoms/TranslatableText";

export function FolderCard({ folder }: { folder: FolderItem }) {
  const { t } = useLanguage();

  return (
    <Link
      to={folder.to}
      className={cn("folder-card group block text-left outline-none", `folder-card--${folder.theme}`)}
    >
      <div className="relative h-[236px] pt-6 transition-transform duration-300 group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
        <div
          className="folder-back absolute inset-x-[6px] top-6 bottom-0 rounded-[18px_18px_20px_20px] shadow-[0_12px_26px_rgba(40,26,24,0.12)]"
          aria-hidden="true"
        />

        <div
          className="absolute inset-x-[14px] top-[10px] h-[112px] z-[2] pointer-events-none"
          aria-hidden="true"
        >
          {folder.peeks.map((peek) => (
            <div
              key={peek.position}
              className={cn(
                "absolute bottom-0 w-[44%] aspect-[4/4.4] rounded-[10px] overflow-hidden bg-white border border-[#281A18]/12 dark:border-[#FCF6D4]/16 transition-transform duration-300 [&_svg]:w-full [&_svg]:h-full",
                peek.position === "center"
                  ? "shadow-[0_12px_24px_rgba(20,20,22,0.2)]"
                  : "shadow-[0_8px_18px_rgba(20,20,22,0.16)]",
                `folder-peek--${peek.position}`
              )}
            >
              {peek.imageSrc ? (
                <img
                  src={peek.imageSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full block object-cover"
                />
              ) : (
                peek.artworkId && <ArtworkPreview id={peek.artworkId} />
              )}
            </div>
          ))}
        </div>

        <div className="folder-front absolute inset-x-0 bottom-0 h-[146px] z-[4] rounded-[0_20px_20px_20px] px-5 pt-6 pb-[18px] flex flex-col justify-end border border-white/40">
          <span className="relative z-[2] text-[0.68rem] font-bold tracking-[0.11em] uppercase opacity-85 mb-[3px]">
            <TranslatableText>{t(folder.countKey)}</TranslatableText>
          </span>
          <div className="relative z-[2] flex items-center justify-between gap-2">
            <h3 className="font-display text-[1.24rem] font-extrabold tracking-[-0.02em] leading-[1.15]">
              <TranslatableText>{t(folder.titleKey)}</TranslatableText>
            </h3>
            <span
              className="text-[1.05rem] font-bold shrink-0 transition-transform duration-300 group-hover:translate-x-[5px] group-focus-visible:translate-x-[5px]"
              aria-hidden="true"
            >
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
