import type { SkillItem } from "../types/portfolio";
import { ASSETS } from "./assets";

export const SKILLS: SkillItem[] = [
  { id: "ae", name: "After Effects", svgKey: "afterEffects" },
  { id: "canva", name: "Canva", imageSrc: ASSETS.canvaLogo, boxVariant: "default" },
  { id: "capcut", name: "CapCut", imageSrc: ASSETS.capcutLogo, boxVariant: "capcut" },
  { id: "figma", name: "Figma", svgKey: "figma" },
  { id: "inkscape", name: "Inkscape", svgKey: "inkscape" },
  { id: "php", name: "PHP", imageSrc: ASSETS.phpLogo, boxVariant: "contain" },
  { id: "js", name: "JavaScript", svgKey: "javascript" },
  { id: "tailwind", name: "Tailwind", svgKey: "tailwind" },
  { id: "laravel", name: "Laravel", imageSrc: ASSETS.laravelLogo, boxVariant: "default" },
  { id: "mysql", name: "MySQL", imageSrc: ASSETS.mysqlLogo, boxVariant: "contain" }
];
