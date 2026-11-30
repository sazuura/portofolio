import type { ExperienceItem } from "../types/portfolio";
import { ASSETS } from "./assets";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sparkle-motion",
    orgText: "Sparkle Motion",
    fullOrgKey: "exp.c1.fullOrg",
    roleKey: "exp.c1.role",
    periodKey: "exp.c1.period",
    employmentTypeKey: "exp.c1.type",
    locationTypeKey: "exp.c1.locType",
    locationKey: "exp.c1.location",
    descKey: "exp.c1.desc",
    skills: ["Adobe After Effects", "Video Editing", "Motion Graphics", "Music Video", "Animasi Visual"],
    logoSrc: ASSETS.sparkleMotionLogo,
    logoAlt: "Logo Sparkle Motion",
    logoFit: "cover"
  },
  {
    id: "diskominfotik",
    orgKey: "exp.c2.org",
    fullOrgKey: "exp.c2.fullOrg",
    roleKey: "exp.c2.role",
    periodKey: "exp.c2.period",
    employmentTypeKey: "exp.c2.type",
    locationTypeKey: "exp.c2.locType",
    locationKey: "exp.c2.location",
    descKey: "exp.c2.desc",
    skills: ["Laravel", "MySQL", "REST API", "Full-Stack Web", "System Testing"],
    logoSrc: ASSETS.diskominfoLogo,
    logoAlt: "Logo Diskominfotik Kab. Bandung Barat",
    logoFit: "contain"
  },
  {
    id: "cyberlabs",
    orgText: "CyberLabs",
    fullOrgKey: "exp.c3.fullOrg",
    roleKey: "exp.c3.role",
    periodKey: "exp.c3.period",
    employmentTypeKey: "exp.c3.type",
    locationTypeKey: "exp.c3.locType",
    locationKey: "exp.c3.location",
    descKey: "exp.c3.desc",
    skills: ["Laravel", "PHP", "MySQL", "Company Profile", "UI Implementation"],
    logoSrc: ASSETS.cyberlabsLogo,
    logoAlt: "Logo CyberLabs",
    logoFit: "contain"
  }
];
