export type ThemeMode = "light" | "dark";
export type Language = "id" | "en";

export type ArtworkId =
  | "web-peek-left"
  | "web-peek-center"
  | "web-peek-right"
  | "game-peek-left"
  | "game-peek-center"
  | "game-peek-right"
  | "video-peek-left"
  | "video-peek-center"
  | "video-peek-right"
  | "design-peek-left"
  | "web-p1-l1"
  | "web-p1-l2"
  | "web-p1-l3"
  | "web-p1-r1"
  | "web-p1-r2"
  | "web-p1-r3"
  | "web-p2-s1"
  | "web-p2-s2"
  | "web-p2-s3"
  | "web-p2-s4"
  | "web-p2-s5"
  | "game-p1-l1"
  | "game-p1-l2"
  | "game-p1-l3"
  | "game-p1-r1"
  | "game-p1-r2"
  | "game-p1-r3"
  | "game-p2-s1"
  | "game-p2-s2"
  | "game-p2-s3"
  | "game-p2-s4"
  | "design-p1-l1"
  | "design-p1-l2"
  | "design-p1-l3"
  | "design-p1-r1"
  | "design-p1-r2"
  | "design-p1-r3"
  | "design-p2-s3"
  | "design-p2-s4"
  | "design-p2-s5"
  | "video-mv-2"
  | "video-mv-3"
  | "video-pr-1"
  | "video-pr-2"
  | "video-pr-3"
  | "video-rl-1"
  | "video-rl-2"
  | "video-rl-3"
  | "video-ot-1"
  | "video-ot-2"
  | "video-ot-3"
  | "org-logo-sa"
  | "org-logo-game"
  | "org-logo-gdd";

export interface SkillItem {
  id: string;
  name: string;
  imageSrc?: string;
  boxVariant?: "default" | "bordered" | "contain" | "capcut";
  svgKey?: "afterEffects" | "figma" | "inkscape" | "javascript" | "tailwind";
}

export interface InterestItem {
  id: string;
  key: string;
  variant: "primary" | "secondary";
}

export interface ExperienceItem {
  id: string;
  orgKey?: string;
  orgText?: string;
  fullOrgKey?: string;
  roleKey: string;
  periodKey: string;
  employmentTypeKey: string;
  locationTypeKey: string;
  locationKey: string;
  descKey: string;
  skills: string[];
  logoSrc: string;
  logoAlt: string;
  logoFit: "contain" | "cover";
}

export type FolderTheme = "espresso" | "butter" | "terra" | "sand";

export interface FolderPeekItem {
  position: "left" | "center" | "right";
  imageSrc?: string;
  artworkId?: ArtworkId;
}

export interface FolderItem {
  id: string;
  to: string;
  theme: FolderTheme;
  countKey: string;
  titleKey: string;
  peeks: [FolderPeekItem, FolderPeekItem, FolderPeekItem];
}

export interface SlideItem {
  id: string;
  capKey: string;
  descKey: string;
  subText?: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
  artworkId?: ArtworkId;
}

export interface PanelShowcaseConfig {
  labelKey: string;
  slides: SlideItem[];
}

export interface FigmaEmbedConfig {
  designEmbedUrl: string;
  protoEmbedUrl?: string;
  designUrl: string;
  protoUrl?: string;
  screensSummaryKey: string;
}

export interface ProjectBlockConfig {
  id: string;
  orgKey?: string;
  orgText?: string;
  roleKey: string;
  year: string;
  tagKey: string;
  subKey: string;
  descKey: string;
  logoSrc?: string;
  logoAlt?: string;
  logoContain?: boolean;
  logoArtworkId?: ArtworkId;
  showcaseType: "dual" | "strip" | "single";
  externalUrl?: string;
  externalLabelKey?: string;
  secondaryExternalUrl?: string;
  secondaryExternalLabelKey?: string;
  figmaEmbed?: FigmaEmbedConfig;
  singleSlide?: SlideItem;
  dualPanels?: [PanelShowcaseConfig, PanelShowcaseConfig];
  stripSlides?: SlideItem[];
}

export type VideoCategoryId = "music-video" | "promo" | "reels" | "other";
export type VideoFilter = "all" | VideoCategoryId | "design-photo";

export interface VideoItem {
  id: string;
  category: VideoCategoryId;
  catKey: string;
  titleKey: string;
  subKey: string;
  descKey: string;
  tools: string[];
  format: "16:9" | "9:16" | "3:4";
  badgeText?: string;
  badgeKey?: string;
  badgeVariant?: "default" | "youtube";
  youtubeId?: string;
  embedUrl?: string;
  youtubeUrl?: string;
  externalUrl?: string;
  externalLabelKey?: string;
  videoSrc?: string;
  posterTimeSec?: number;
  artworkId?: ArtworkId;
}

export interface VideoCategorySectionData {
  id: VideoCategoryId;
  titleKey: string;
  countKey: string;
  descKey: string;
  videos: VideoItem[];
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export interface CharacterAnimationState {
  id: "idle" | "walk" | "run";
  labelKey: string;
  frames: string[];
  frameDurationMs: number;
}

export interface GameCharacterConfig {
  id: string;
  name: string;
  roleKey: string;
  descKey: string;
  stageTheme: "warm" | "horror";
  animations: CharacterAnimationState[];
}

export interface GameGameplayVideoConfig {
  embedUrl?: string;
  youtubeUrl?: string;
  posterSrc: string;
  badgeKey: string;
  titleKey: string;
  descKey: string;
  placeholderKey: string;
}

export interface GameShowcaseData {
  hero: {
    orgKey: string;
    roleKey: string;
    year: string;
    tagKey: string;
    descKey: string;
    logoArtworkId: ArtworkId;
  };
  gameplayVideo: GameGameplayVideoConfig;
  characters: GameCharacterConfig[];
  environments: SlideItem[];
}
