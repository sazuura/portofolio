import type { GameShowcaseData } from "../types/portfolio";
import envKoridorSenja from "../assets/img/game/tempat/01-koridor-senja.jpg";
import envRuangDosenSenja from "../assets/img/game/tempat/02-ruang-dosen-senja.jpg";
import envRuangDosenMalam from "../assets/img/game/tempat/03-ruang-dosen-malam.jpg";
import envAreaLiftHoror from "../assets/img/game/tempat/04-area-lift-horor.jpg";
import envEndingGelap from "../assets/img/game/tempat/05-ending-gelap.jpg";
import envEndingTerang from "../assets/img/game/tempat/06-ending-terang.jpg";

const alyaModules = import.meta.glob<string>("../assets/img/game/alya/*.png", {
  eager: true,
  import: "default"
});

const hantuModules = import.meta.glob<string>("../assets/img/game/hantu/*.png", {
  eager: true,
  import: "default"
});

function pickSortedFrames(modules: Record<string, string>, prefix: string): string[] {
  return Object.entries(modules)
    .filter(([path]) => {
      const filename = path.split("/").pop() ?? "";
      return filename.startsWith(prefix);
    })
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, src]) => src);
}

export const GAME_SHOWCASE_DATA: GameShowcaseData = {
  hero: {
    orgKey: "game.hero.org",
    roleKey: "game.hero.role",
    year: "2025",
    tagKey: "game.hero.tag",
    descKey: "game.hero.desc",
    logoArtworkId: "org-logo-game"
  },
  gameplayVideo: {
    embedUrl: "",
    youtubeUrl: "",
    posterSrc: envEndingTerang,
    badgeKey: "game.video.badge",
    titleKey: "game.video.title",
    descKey: "game.video.desc",
    placeholderKey: "game.video.placeholder"
  },
  characters: [
    {
      id: "alya",
      name: "Alya",
      roleKey: "game.char.alya.role",
      descKey: "game.char.alya.desc",
      stageTheme: "warm",
      animations: [
        {
          id: "idle",
          labelKey: "game.char.state.idle",
          frames: pickSortedFrames(alyaModules, "idle"),
          frameDurationMs: 220
        },
        {
          id: "walk",
          labelKey: "game.char.state.walk",
          frames: pickSortedFrames(alyaModules, "walk"),
          frameDurationMs: 120
        },
        {
          id: "run",
          labelKey: "game.char.state.run",
          frames: pickSortedFrames(alyaModules, "run"),
          frameDurationMs: 95
        }
      ]
    },
    {
      id: "hantu",
      name: "Hantu",
      roleKey: "game.char.hantu.role",
      descKey: "game.char.hantu.desc",
      stageTheme: "horror",
      animations: [
        {
          id: "idle",
          labelKey: "game.char.state.idle",
          frames: pickSortedFrames(hantuModules, "idle"),
          frameDurationMs: 240
        },
        {
          id: "walk",
          labelKey: "game.char.state.walk",
          frames: pickSortedFrames(hantuModules, "walk"),
          frameDurationMs: 150
        }
      ]
    }
  ],
  environments: [
    {
      id: "env-1",
      capKey: "game.env.s1.cap",
      descKey: "game.env.s1.desc",
      imageSrc: envKoridorSenja,
      imageAlt: "Koridor Laboratorium & Ruang Dosen (Suasana Senja)"
    },
    {
      id: "env-2",
      capKey: "game.env.s2.cap",
      descKey: "game.env.s2.desc",
      imageSrc: envRuangDosenSenja,
      imageAlt: "Ruang Dosen Pembimbing (Senja)"
    },
    {
      id: "env-3",
      capKey: "game.env.s3.cap",
      descKey: "game.env.s3.desc",
      imageSrc: envRuangDosenMalam,
      imageAlt: "Ruang Dosen Pembimbing (Malam)"
    },
    {
      id: "env-4",
      capKey: "game.env.s4.cap",
      descKey: "game.env.s4.desc",
      imageSrc: envAreaLiftHoror,
      imageAlt: "Lorong Lift Kampus (Zona Horor)"
    },
    {
      id: "env-5",
      capKey: "game.env.s5.cap",
      descKey: "game.env.s5.desc",
      imageSrc: envEndingGelap,
      imageAlt: "Halaman Kampus UNPAS (Ending Gelap)"
    },
    {
      id: "env-6",
      capKey: "game.env.s6.cap",
      descKey: "game.env.s6.desc",
      imageSrc: envEndingTerang,
      imageAlt: "Halaman Kampus UNPAS (Ending Terang)"
    }
  ]
};
