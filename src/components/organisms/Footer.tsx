import { useLanguage } from "../../hooks/useLanguage";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <p>{t("footer.copy")}</p>
      </div>
    </footer>
  );
}
