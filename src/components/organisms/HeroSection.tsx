import { motion } from "motion/react";
import { useLanguage } from "../../hooks/useLanguage";
import { Badge } from "../atoms/Badge";
import { Divider } from "../atoms/Divider";
import { Pill } from "../atoms/Pill";
import { SparkleStar } from "../atoms/SparkleStar";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="hero" id="hero">
      <motion.div
        className="container"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="hero-year-row">
          <span className="year-circle" aria-hidden="true" />
          <Badge variant="year">2026</Badge>
        </div>

        <div className="hero-word-stage">
          <h1 className="hero-word">{t("hero.title")}</h1>

          <SparkleStar className="hero-star--1" />
          <SparkleStar className="hero-star--2" />
          <SparkleStar className="hero-star--3" />
          <SparkleStar className="hero-star--4" />
          <SparkleStar className="hero-star--5" />
          <span className="hero-dot-star hero-dot-star--1" aria-hidden="true" />
          <span className="hero-dot-star hero-dot-star--2" aria-hidden="true" />
        </div>

        <div className="hero-bottom-row">
          <Pill variant="role">{t("hero.role")}</Pill>

          <div className="hero-name-badge">
            <span className="dot-gold" aria-hidden="true" />
            <Pill variant="name">Salma Az Zahra</Pill>
          </div>
        </div>

        <Divider className="hero-divider" />
      </motion.div>
    </section>
  );
}
