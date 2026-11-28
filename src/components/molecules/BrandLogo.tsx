import { Link } from "react-router-dom";

export function BrandLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      to="/#hero"
      className="brand"
      aria-label="Salma Az Zahra Portofolio Home"
      onClick={onClick}
    >
      <span className="brand-monogram">SA</span>
      <span className="brand-name">Salma Az Zahra</span>
    </Link>
  );
}
