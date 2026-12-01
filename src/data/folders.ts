import type { FolderItem } from "../types/portfolio";
import { ASSETS } from "./assets";

export const WORK_FOLDERS: FolderItem[] = [
  {
    id: "web-dev",
    to: "/karya/web-dev",
    theme: "espresso",
    countKey: "works.f1.count",
    titleKey: "works.f1.title",
    peeks: [
      { position: "left", imageSrc: ASSETS.webSalmaLaundry },
      { position: "center", imageSrc: ASSETS.webTropisianimal },
      { position: "right", imageSrc: ASSETS.webDiskominfotikRapat }
    ]
  },
  {
    id: "uiux-design",
    to: "/karya/uiux-design",
    theme: "sand",
    countKey: "works.f4.count",
    titleKey: "works.f4.title",
    peeks: [
      { position: "left", imageSrc: ASSETS.ewasteDistribusiDaerah },
      { position: "center", imageSrc: ASSETS.ewasteDashboard },
      { position: "right", artworkId: "design-peek-left" }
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
      { position: "left", imageSrc: ASSETS.posterNatalHmtif },
      { position: "center", artworkId: "video-peek-center" },
      { position: "right", imageSrc: ASSETS.profilePortrait }
    ]
  }
];
