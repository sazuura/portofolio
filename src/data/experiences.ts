import type { ExperienceItem } from "../types/portfolio";
import { ASSETS } from "./assets";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "diskominfotik",
    orgKey: "exp.c1.org",
    roleKey: "exp.c1.role",
    periodKey: "exp.c1.period",
    logoSrc: ASSETS.diskominfoLogo,
    logoAlt: "Logo Diskominfotik Kab. Bandung Barat",
    logoFit: "contain"
  },
  {
    id: "sparkle-motion",
    orgText: "Sparkle Motion",
    roleKey: "exp.c2.role",
    periodKey: "exp.c2.period",
    logoSrc: ASSETS.sparkleMotionLogo,
    logoAlt: "Logo Sparkle Motion",
    logoFit: "cover"
  }
];
