import type { FolderItem } from "../types/portfolio";
import { ASSETS } from "./assets";

export const WORK_FOLDERS: FolderItem[] = [
  {
    id: "web-uiux",
    to: "/karya/web-uiux",
    theme: "espresso",
    countKey: "works.f1.count",
    titleKey: "works.f1.title",
    peeks: [
      { position: "left", imageSrc: ASSETS.ewasteDistribusiDaerah },
      { position: "center", imageSrc: ASSETS.ewasteDashboard },
      { position: "right", artworkId: "web-peek-right" }
    ]
  },
  {
    id: "game-design",
    to: "/karya/game-design",
    theme: "butter",
    countKey: "works.f2.count",
    titleKey: "works.f2.title",
    peeks: [
      { position: "left", artworkId: "game-peek-left" },
      { position: "center", artworkId: "game-peek-center" },
      { position: "right", artworkId: "game-peek-right" }
    ]
  },
  {
    id: "video-motion",
    to: "/karya/video-motion",
    theme: "terra",
    countKey: "works.f3.count",
    titleKey: "works.f3.title",
    peeks: [
      { position: "left", artworkId: "video-peek-left" },
      { position: "center", artworkId: "video-peek-center" },
      { position: "right", artworkId: "video-peek-right" }
    ]
  },
  {
    id: "desain-foto",
    to: "/karya/desain-foto",
    theme: "sand",
    countKey: "works.f4.count",
    titleKey: "works.f4.title",
    peeks: [
      { position: "left", imageSrc: ASSETS.posterNatalHmtif },
      { position: "center", imageSrc: ASSETS.profilePortrait },
      { position: "right", imageSrc: ASSETS.secondaryPortrait }
    ]
  }
];
