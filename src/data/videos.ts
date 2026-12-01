import type { SlideItem, VideoCategorySectionData, VideoFilter } from "../types/portfolio";
import { ASSETS } from "./assets";

export const VIDEO_FILTER_OPTIONS: { id: VideoFilter; labelKey: string }[] = [
  { id: "all", labelKey: "video.filter.all" },
  { id: "music-video", labelKey: "video.filter.mv" },
  { id: "promo", labelKey: "video.filter.promo" },
  { id: "reels", labelKey: "video.filter.reels" },
  { id: "other", labelKey: "video.filter.other" },
  { id: "design-photo", labelKey: "video.filter.designPhoto" }
];

export const DESIGN_PHOTO_ITEMS: SlideItem[] = [
  {
    id: "dp-1",
    capKey: "design.p2.s3.cap",
    descKey: "design.p2.s3.desc",
    subText: "Desain Grafis · HMTIF UNPAS",
    imageSrc: ASSETS.posterNatalHmtif,
    imageAlt: "Poster Ucapan Natal dan Tahun Baru 2026 HMTIF UNPAS",
    imagePosition: "center"
  },
  {
    id: "dp-2",
    capKey: "design.p2.s1.cap",
    descKey: "design.p2.s1.desc",
    subText: "Fotografi · Tone Editing",
    imageSrc: ASSETS.profilePortrait,
    imageAlt: "Potret Wisuda Editorial"
  },
  {
    id: "dp-3",
    capKey: "design.p2.s2.cap",
    descKey: "design.p2.s2.desc",
    subText: "Fotografi · Pencahayaan",
    imageSrc: ASSETS.secondaryPortrait,
    imageAlt: "Dokumentasi Foto Wisuda"
  }
];

export const VIDEO_SECTIONS: VideoCategorySectionData[] = [
  {
    id: "music-video",
    titleKey: "video.sec.mv.title",
    countKey: "video.sec.mv.count",
    descKey: "video.sec.mv.desc",
    videos: [
      {
        id: "mv-1",
        category: "music-video",
        catKey: "video.filter.mv",
        titleKey: "video.mv1.title",
        subKey: "video.mv1.sub",
        descKey: "video.mv1.desc",
        tools: ["Adobe After Effects", "Motion Graphics", "Lyric Animation", "Visual FX"],
        format: "16:9",
        badgeVariant: "youtube",
        youtubeId: "5gMwPD_Ih_4",
        embedUrl: "https://www.youtube.com/embed/5gMwPD_Ih_4?si=n3hvERFr8JMAbStG",
        youtubeUrl: "https://www.youtube.com/watch?v=5gMwPD_Ih_4"
      },
      {
        id: "mv-2",
        category: "music-video",
        catKey: "video.filter.mv",
        titleKey: "video.mv2.title",
        subKey: "video.mv2.sub",
        descKey: "video.mv2.desc",
        tools: ["Adobe After Effects", "Kinetic Lyrics", "Motion Graphics", "Visual FX"],
        format: "16:9",
        badgeVariant: "youtube",
        youtubeId: "dTia8lpt8R8",
        embedUrl: "https://www.youtube.com/embed/dTia8lpt8R8?si=jMhdkGFyjNR-31fx",
        youtubeUrl: "https://youtu.be/dTia8lpt8R8?si=jMhdkGFyjNR-31fx"
      },
      {
        id: "mv-3",
        category: "music-video",
        catKey: "video.filter.mv",
        titleKey: "video.mv3.title",
        subKey: "video.mv3.sub",
        descKey: "video.mv3.desc",
        tools: ["Adobe After Effects", "Kinetic Typography", "Motion Graphics", "Color Grading"],
        format: "16:9",
        badgeVariant: "youtube",
        youtubeId: "iYas2YoIwXE",
        embedUrl: "https://www.youtube.com/embed/iYas2YoIwXE?si=k52GYdwEFHVRfZTR",
        youtubeUrl: "https://youtu.be/iYas2YoIwXE?si=k52GYdwEFHVRfZTR"
      }
    ]
  },
  {
    id: "promo",
    titleKey: "video.sec.promo.title",
    countKey: "video.sec.promo.count",
    descKey: "video.sec.promo.desc",
    videos: [
      {
        id: "pr-1",
        category: "promo",
        catKey: "video.filter.promo",
        titleKey: "video.pr1.title",
        subKey: "video.pr1.sub",
        descKey: "video.pr1.desc",
        tools: ["Adobe After Effects", "Motion Graphics", "Launch PV", "Visual FX"],
        format: "16:9",
        badgeVariant: "youtube",
        youtubeId: "PZDWC9ZyHCI",
        embedUrl: "https://www.youtube.com/embed/PZDWC9ZyHCI?si=QqVuy6urMM5K6vU4",
        youtubeUrl: "https://youtu.be/PZDWC9ZyHCI?si=QqVuy6urMM5K6vU4"
      },
      {
        id: "pr-2",
        category: "promo",
        catKey: "video.filter.promo",
        titleKey: "video.pr2.title",
        subKey: "video.pr2.sub",
        descKey: "video.pr2.desc",
        tools: ["Adobe After Effects", "Motion Graphics", "Game PV", "Kinetic Typography"],
        format: "16:9",
        badgeVariant: "youtube",
        youtubeId: "a7xxDSAH3kA",
        embedUrl: "https://www.youtube.com/embed/a7xxDSAH3kA?si=6mfBnovdVR8SwgLX",
        youtubeUrl: "https://youtu.be/a7xxDSAH3kA?si=6mfBnovdVR8SwgLX"
      }
    ]
  },
  {
    id: "reels",
    titleKey: "video.sec.reels.title",
    countKey: "video.sec.reels.count",
    descKey: "video.sec.reels.desc",
    videos: [
      {
        id: "rl-1",
        category: "reels",
        catKey: "video.filter.reels",
        titleKey: "video.rl1.title",
        subKey: "video.rl1.sub",
        descKey: "video.rl1.desc",
        tools: ["Adobe After Effects", "UI Motion Graphics", "Kinetic Typography", "9:16 Reels"],
        format: "9:16",
        badgeText: "After Effects",
        videoSrc: ASSETS.reelsBleachersVideo
      },
      {
        id: "rl-2",
        category: "reels",
        catKey: "video.filter.reels",
        titleKey: "video.rl2.title",
        subKey: "video.rl2.sub",
        descKey: "video.rl2.desc",
        tools: ["Adobe After Effects", "Motion Graphics", "Kinetic Typography", "3:4 Loop"],
        format: "3:4",
        badgeText: "After Effects",
        videoSrc: ASSETS.reelsLoopemberVideo,
        posterTimeSec: 0.8
      }
    ]
  },
  {
    id: "other",
    titleKey: "video.sec.other.title",
    countKey: "video.sec.other.count",
    descKey: "video.sec.other.desc",
    videos: [
      {
        id: "ot-1",
        category: "other",
        catKey: "video.filter.other",
        titleKey: "video.ot1.title",
        subKey: "video.ot1.sub",
        descKey: "video.ot1.desc",
        tools: ["Adobe After Effects", "Kinetic Typography", "AMV Edit", "Color Grading"],
        format: "16:9",
        badgeText: "After Effects",
        videoSrc: ASSETS.amvXyzonLantasVideo,
        posterTimeSec: 9
      }
    ]
  }
];
