import { useLanguage } from "../../hooks/useLanguage";

export function EduPill() {
  const { t } = useLanguage();

  return (
    <div className="edu-pill">
      <strong>Universitas Pasundan</strong>
      <span>{t("profile.edu")}</span>
    </div>
  );
}
