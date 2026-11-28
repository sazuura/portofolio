import { useLanguage } from "../../hooks/useLanguage";
import { Button } from "../atoms/Button";
import { Divider } from "../atoms/Divider";
import { SectionKicker } from "../atoms/SectionKicker";

export function CategoryHeader({ titleKey }: { titleKey: string }) {
  const { t } = useLanguage();

  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-head">
          <Button variant="pill" to="/#works">
            <span className="back-arrow" aria-hidden="true">
              ←
            </span>
            <span>{t("page.back")}</span>
          </Button>
          <div className="page-head-titles">
            <SectionKicker label={t("works.kicker")} variant="page" />
            <h1 className="page-title">{t(titleKey)}</h1>
          </div>
        </div>
        <Divider />
      </div>
    </section>
  );
}
