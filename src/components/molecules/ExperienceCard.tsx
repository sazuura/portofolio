import { useLanguage } from "../../hooks/useLanguage";
import type { ExperienceItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { Badge } from "../atoms/Badge";

export function ExperienceCard({ item }: { item: ExperienceItem }) {
  const { t } = useLanguage();
  const orgName = item.orgKey ? t(item.orgKey) : item.orgText ?? "";

  return (
    <article className="exp-card">
      <div className="exp-logo-box">
        <img
          className={cn(
            "exp-logo-img",
            item.logoFit === "contain" ? "exp-logo-img--contain" : "exp-logo-img--cover"
          )}
          src={item.logoSrc}
          alt={item.logoAlt}
        />
      </div>
      <div className="exp-info">
        <h3 className="exp-org">{orgName}</h3>
        <p className="exp-role">{t(item.roleKey)}</p>
        <Badge variant="period">{t(item.periodKey)}</Badge>
      </div>
    </article>
  );
}
