import type { VideoCategorySectionData, VideoFilter } from "../types/portfolio";

export const VIDEO_FILTER_OPTIONS: { id: VideoFilter; labelKey: string }[] = [
  { id: "all", labelKey: "video.filter.all" },
  { id: "music-video", labelKey: "video.filter.mv" },
  { id: "promo", labelKey: "video.filter.promo" },
  { id: "reels", labelKey: "video.filter.reels" },
  { id: "other", labelKey: "video.filter.other" }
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
        tools: ["Videografi", "Video Editing", "Color Grading"],
        format: "16:9",
        badgeText: "✓ YouTube",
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
        tools: ["Adobe After Effects", "Lyric Motion", "Visual FX"],
        format: "16:9",
        badgeKey: "video.badge.freelance",
        artworkId: "video-mv-2"
      },
      {
        id: "mv-3",
        category: "music-video",
        catKey: "video.filter.mv",
        titleKey: "video.mv3.title",
        subKey: "video.mv3.sub",
        descKey: "video.mv3.desc",
        tools: ["Videografi", "Color Grading", "Narrative Edit"],
        format: "16:9",
        badgeKey: "video.badge.freelance",
        artworkId: "video-mv-3"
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
        tools: ["Sparkle Motion", "After Effects", "Motion Promo"],
        format: "16:9",
        badgeText: "Sparkle Motion",
        artworkId: "video-pr-1"
      },
      {
        id: "pr-2",
        category: "promo",
        catKey: "video.filter.promo",
        titleKey: "video.pr2.title",
        subKey: "video.pr2.sub",
        descKey: "video.pr2.desc",
        tools: ["After Effects", "Sound Design", "Event Teaser"],
        format: "16:9",
        badgeText: "Kominfo",
        artworkId: "video-pr-2"
      },
      {
        id: "pr-3",
        category: "promo",
        catKey: "video.filter.promo",
        titleKey: "video.pr3.title",
        subKey: "video.pr3.sub",
        descKey: "video.pr3.desc",
        tools: ["CapCut", "Video Editing", "Product Highlight"],
        format: "16:9",
        badgeKey: "video.badge.freelance",
        artworkId: "video-pr-3"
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
        tools: ["CapCut", "9:16 Vertical", "Beat Transitions"],
        format: "9:16",
        badgeText: "CapCut",
        artworkId: "video-rl-1"
      },
      {
        id: "rl-2",
        category: "reels",
        catKey: "video.filter.reels",
        titleKey: "video.rl2.title",
        subKey: "video.rl2.sub",
        descKey: "video.rl2.desc",
        tools: ["CapCut", "Speed Ramp", "Audio Sync"],
        format: "9:16",
        badgeText: "CapCut",
        artworkId: "video-rl-2"
      },
      {
        id: "rl-3",
        category: "reels",
        catKey: "video.filter.reels",
        titleKey: "video.rl3.title",
        subKey: "video.rl3.sub",
        descKey: "video.rl3.desc",
        tools: ["Videografi", "Event Recap", "Reels"],
        format: "9:16",
        badgeText: "Recap",
        artworkId: "video-rl-3"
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
        tools: ["Adobe After Effects", "Kinetic Typography"],
        format: "16:9",
        badgeText: "After Effects",
        artworkId: "video-ot-1"
      },
      {
        id: "ot-2",
        category: "other",
        catKey: "video.filter.other",
        titleKey: "video.ot2.title",
        subKey: "video.ot2.sub",
        descKey: "video.ot2.desc",
        tools: ["Sparkle Motion", "After Effects", "Logo Animation"],
        format: "16:9",
        badgeText: "Sparkle Motion",
        artworkId: "video-ot-2"
      },
      {
        id: "ot-3",
        category: "other",
        catKey: "video.filter.other",
        titleKey: "video.ot3.title",
        subKey: "video.ot3.sub",
        descKey: "video.ot3.desc",
        tools: ["After Effects", "Visual FX", "Compositing"],
        format: "16:9",
        badgeText: "Motion FX",
        artworkId: "video-ot-3"
      }
    ]
  }
];
