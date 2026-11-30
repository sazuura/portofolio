import { Briefcase, Calendar, Globe, MapPin } from "lucide-react";
import { useLanguage } from "../../hooks/useLanguage";
import type { ExperienceItem } from "../../types/portfolio";
import { cn } from "../../utils/cn";
import { Badge } from "../atoms/Badge";
import { ModalFrame } from "../molecules/ModalFrame";

export interface ExperienceDetailModalProps {
  experience: ExperienceItem | null;
  onClose: () => void;
}

export function ExperienceDetailModal({ experience, onClose }: ExperienceDetailModalProps) {
  const { t } = useLanguage();

  const orgShort = experience
    ? experience.orgKey
      ? t(experience.orgKey)
      : experience.orgText ?? ""
    : "";
  const fullOrgName = experience?.fullOrgKey ? t(experience.fullOrgKey) : orgShort;

  return (
    <ModalFrame
      id="experienceModal"
      closeBtnId="experienceModalClose"
      labelledBy="experienceModalTitle"
      variant="lightbox"
      isOpen={experience !== null}
      onClose={onClose}
    >
      {experience && (
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex items-start gap-4 pr-8">
            <div className="w-[68px] h-[68px] sm:w-[74px] sm:h-[74px] rounded-[16px] bg-white border border-[var(--border)] overflow-hidden grid place-items-center shrink-0 shadow-[var(--shadow-sm)]">
              <img
                src={experience.logoSrc}
                alt={experience.logoAlt}
                className={cn(
                  "w-full h-full block",
                  experience.logoFit === "contain" ? "object-contain p-2" : "object-cover"
                )}
              />
            </div>

            <div className="flex flex-col gap-1 min-w-0">
              <h3
                id="experienceModalTitle"
                className="font-display text-[1.24rem] sm:text-[1.42rem] font-extrabold text-[var(--ink)] leading-[1.2]"
              >
                {t(experience.roleKey)}
              </h3>
              <p className="text-[0.94rem] font-bold text-[var(--accent)] leading-[1.35]">
                {fullOrgName}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border)]">
            <div className="flex items-start gap-2.5">
              <Briefcase size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[0.68rem] font-bold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
                  {t("exp.modal.type")}
                </span>
                <span className="text-[0.86rem] font-semibold text-[var(--ink)]">
                  {t(experience.employmentTypeKey)}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Calendar size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[0.68rem] font-bold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
                  {t("exp.modal.period")}
                </span>
                <span className="text-[0.86rem] font-semibold text-[var(--ink)]">
                  {t(experience.periodKey)}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Globe size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[0.68rem] font-bold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
                  {t("exp.modal.locationScope")}
                </span>
                <span className="text-[0.86rem] font-semibold text-[var(--ink)]">
                  {t(experience.locationTypeKey)}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-[0.68rem] font-bold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
                  {t("exp.modal.location")}
                </span>
                <span className="text-[0.86rem] font-semibold text-[var(--ink)] break-words">
                  {t(experience.locationKey)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-[0.72rem] font-extrabold tracking-[0.1em] uppercase text-[var(--text-secondary)]">
              {t("exp.modal.desc")}
            </span>
            <p className="text-[0.92rem] text-[var(--ink)] leading-[1.72] text-justify">
              {t(experience.descKey)}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-[0.72rem] font-extrabold tracking-[0.1em] uppercase text-[var(--text-secondary)]">
              {t("exp.modal.skills")}
            </span>
            <div className="flex flex-wrap gap-2">
              {experience.skills.map((skill) => (
                <Badge key={skill} variant="tool">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}
    </ModalFrame>
  );
}
