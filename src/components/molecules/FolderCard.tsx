import { Link } from "react-router-dom";
import { useLanguage } from "../../hooks/useLanguage";
import type { FolderItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { ArtworkPreview } from "../atoms/ArtworkPreview";

export function FolderCard({ folder }: { folder: FolderItem }) {
  const { t } = useLanguage();

  return (
    <Link to={folder.to} className={cn("folder-card", `folder-card--${folder.theme}`)}>
      <div className="folder-stage">
        <div className="folder-back" aria-hidden="true" />
        <div className="folder-peeks" aria-hidden="true">
          {folder.peeks.map((peek) => (
            <div key={peek.position} className={cn("folder-peek", `folder-peek--${peek.position}`)}>
              {peek.imageSrc ? (
                <img src={peek.imageSrc} alt="" />
              ) : (
                peek.artworkId && <ArtworkPreview id={peek.artworkId} />
              )}
            </div>
          ))}
        </div>
        <div className="folder-front">
          <span className="folder-count">{t(folder.countKey)}</span>
          <div className="folder-title-row">
            <h3 className="folder-title">{t(folder.titleKey)}</h3>
            <span className="folder-arrow" aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
