import type { ProjectBlockConfig } from "../types/portfolio";
import { ASSETS } from "./assets";

export const UIUX_PROJECTS: ProjectBlockConfig[] = [
  {
    id: "tugas-akhir-wireframe",
    orgKey: "web.p4.org",
    roleKey: "web.p4.role",
    year: "2025",
    tagKey: "web.p4.tag",
    subKey: "web.p4.sub",
    descKey: "web.p4.desc",
    logoArtworkId: "org-logo-sa",
    externalUrl: "https://www.figma.com/design/CK11OLsWlMf25NynINfsqW/Tugas-Akhir?node-id=0-1&t=ZlXwUlel9LTruLTs-1",
    externalLabelKey: "web.viewFigma",
    figmaEmbed: {
      designEmbedUrl:
        "https://embed.figma.com/design/CK11OLsWlMf25NynINfsqW/Tugas-Akhir?node-id=0-1&embed-host=share",
      designUrl:
        "https://www.figma.com/design/CK11OLsWlMf25NynINfsqW/Tugas-Akhir?node-id=0-1&t=ZlXwUlel9LTruLTs-1",
      screensSummaryKey: "web.p4.screensSummary"
    },
    showcaseType: "strip"
  },
  {
    id: "ewaste-uiux",
    orgKey: "web.p2.org",
    roleKey: "web.p2.role",
    year: "2026",
    tagKey: "web.p2.tag",
    subKey: "web.p2.sub",
    descKey: "web.p2.desc",
    logoArtworkId: "org-logo-sa",
    externalUrl: "https://www.figma.com/design/SguXxpf0J3FSa1ucG6Pl5a/WB-092-Akademi---School-Admission-Dashboard--Community-?node-id=0-1&t=gMIXTgMH24Aagdcd-1",
    externalLabelKey: "web.viewFigma",
    secondaryExternalUrl: "https://www.figma.com/proto/SguXxpf0J3FSa1ucG6Pl5a/WB-092-Akademi---School-Admission-Dashboard--Community-?node-id=0-1&t=gMIXTgMH24Aagdcd-1",
    secondaryExternalLabelKey: "web.viewProto",
    figmaEmbed: {
      designEmbedUrl:
        "https://embed.figma.com/design/SguXxpf0J3FSa1ucG6Pl5a/WB-092-Akademi---School-Admission-Dashboard--Community-?node-id=0-1&embed-host=share",
      protoEmbedUrl:
        "https://embed.figma.com/proto/SguXxpf0J3FSa1ucG6Pl5a/WB-092-Akademi---School-Admission-Dashboard--Community-?node-id=0-1&scaling=scale-down-width&content-scaling=fixed&embed-host=share",
      designUrl:
        "https://www.figma.com/design/SguXxpf0J3FSa1ucG6Pl5a/WB-092-Akademi---School-Admission-Dashboard--Community-?node-id=0-1&t=gMIXTgMH24Aagdcd-1",
      protoUrl:
        "https://www.figma.com/proto/SguXxpf0J3FSa1ucG6Pl5a/WB-092-Akademi---School-Admission-Dashboard--Community-?node-id=0-1&t=gMIXTgMH24Aagdcd-1",
      screensSummaryKey: "web.p2.screensSummary"
    },
    showcaseType: "dual",
    dualPanels: [
      {
        labelKey: "web.p2.leftLabel",
        slides: [
          {
            id: "web-e1",
            capKey: "web.p2.l1.cap",
            descKey: "web.p2.l1.desc",
            imageSrc: ASSETS.ewasteDashboard,
            imageAlt: "Dashboard Utama Manajemen E-Waste",
            imagePosition: "top"
          }
        ]
      },
      {
        labelKey: "web.p2.rightLabel",
        slides: [
          {
            id: "web-e2",
            capKey: "web.p2.r1.cap",
            descKey: "web.p2.r1.desc",
            imageSrc: ASSETS.ewasteDistribusiDaerah,
            imageAlt: "Halaman Distribusi Daerah E-Waste",
            imagePosition: "top"
          }
        ]
      }
    ]
  }
];

export const WEB_DEV_PROJECTS: ProjectBlockConfig[] = [
  {
    id: "meeting-scheduler",
    orgKey: "web.p1.org",
    roleKey: "web.p1.role",
    year: "2025",
    tagKey: "web.p1.tag",
    subKey: "web.p1.sub",
    descKey: "web.p1.desc",
    logoSrc: ASSETS.diskominfoLogo,
    logoAlt: "Logo Diskominfotik Kab. Bandung Barat",
    logoContain: true,
    showcaseType: "single",
    singleSlide: {
      id: "web-diskom-1",
      capKey: "web.p1.l1.cap",
      descKey: "web.p1.l1.desc",
      imageSrc: ASSETS.webDiskominfotikRapat,
      imageAlt: "Dashboard Aplikasi Penjadwalan Rapat dan Inventaris Diskominfotik",
      imagePosition: "top"
    }
  },
  {
    id: "salma-laundry",
    orgKey: "web.p5.org",
    roleKey: "web.p5.role",
    year: "2024",
    tagKey: "web.p5.tag",
    subKey: "web.p5.sub",
    descKey: "web.p5.desc",
    logoSrc: ASSETS.laravelLogo,
    logoAlt: "Logo Laravel",
    logoContain: true,
    showcaseType: "single",
    singleSlide: {
      id: "web-laundry-1",
      capKey: "web.p5.s1.cap",
      descKey: "web.p5.s1.desc",
      imageSrc: ASSETS.webSalmaLaundry,
      imageAlt: "Dashboard Sistem Manajemen Salma Laundry",
      imagePosition: "top"
    }
  },
  {
    id: "tropisianimal-web",
    orgKey: "web.p3.org",
    roleKey: "web.p3.role",
    year: "2021",
    tagKey: "web.p3.tag",
    subKey: "web.p3.sub",
    descKey: "web.p3.desc",
    logoSrc: ASSETS.cyberlabsLogo,
    logoAlt: "Logo CyberLabs",
    logoContain: true,
    showcaseType: "single",
    singleSlide: {
      id: "web-tropis-1",
      capKey: "web.p3.l1.cap",
      descKey: "web.p3.l1.desc",
      imageSrc: ASSETS.webTropisianimal,
      imageAlt: "Halaman Utama Website Company Profile Tropisianimal",
      imagePosition: "top"
    }
  }
];

export const GAME_DESIGN_PROJECTS: ProjectBlockConfig[] = [
  {
    id: "game-dev-project",
    orgKey: "game.p1.org",
    roleKey: "game.p1.role",
    year: "2025",
    tagKey: "game.p1.tag",
    subKey: "game.p1.sub",
    descKey: "game.p1.desc",
    logoArtworkId: "org-logo-game",
    showcaseType: "dual",
    dualPanels: [
      {
        labelKey: "game.p1.leftLabel",
        slides: [
          { id: "game-l1", capKey: "game.p1.l1.cap", descKey: "game.p1.l1.desc", artworkId: "game-p1-l1" },
          { id: "game-l2", capKey: "game.p1.l2.cap", descKey: "game.p1.l2.desc", artworkId: "game-p1-l2" },
          { id: "game-l3", capKey: "game.p1.l3.cap", descKey: "game.p1.l3.desc", artworkId: "game-p1-l3" }
        ]
      },
      {
        labelKey: "game.p1.rightLabel",
        slides: [
          { id: "game-r1", capKey: "game.p1.r1.cap", descKey: "game.p1.r1.desc", artworkId: "game-p1-r1" },
          { id: "game-r2", capKey: "game.p1.r2.cap", descKey: "game.p1.r2.desc", artworkId: "game-p1-r2" },
          { id: "game-r3", capKey: "game.p1.r3.cap", descKey: "game.p1.r3.desc", artworkId: "game-p1-r3" }
        ]
      }
    ]
  },
  {
    id: "game-gdd",
    orgKey: "game.p2.org",
    roleKey: "game.p2.role",
    year: "2024–2025",
    tagKey: "game.p2.tag",
    subKey: "game.p2.sub",
    descKey: "game.p2.desc",
    logoArtworkId: "org-logo-gdd",
    showcaseType: "strip",
    stripSlides: [
      { id: "game-s1", capKey: "game.p2.s1.cap", descKey: "game.p2.s1.desc", subText: "Concept & Setting", artworkId: "game-p2-s1" },
      { id: "game-s2", capKey: "game.p2.s2.cap", descKey: "game.p2.s2.desc", subText: "Branching Narrative", artworkId: "game-p2-s2" },
      { id: "game-s3", capKey: "game.p2.s3.cap", descKey: "game.p2.s3.desc", subText: "UX Wireframe", artworkId: "game-p2-s3" },
      { id: "game-s4", capKey: "game.p2.s4.cap", descKey: "game.p2.s4.desc", subText: "Feedback Tuning", artworkId: "game-p2-s4" }
    ]
  }
];

export const DESAIN_FOTO_PROJECTS: ProjectBlockConfig[] = [
  {
    id: "diskominfotik-design",
    orgKey: "design.p1.org",
    roleKey: "design.p1.role",
    year: "2025",
    tagKey: "design.p1.tag",
    subKey: "design.p1.sub",
    descKey: "design.p1.desc",
    logoSrc: ASSETS.diskominfoLogo,
    logoAlt: "Logo Diskominfotik Kab. Bandung Barat",
    logoContain: true,
    showcaseType: "dual",
    dualPanels: [
      {
        labelKey: "design.p1.leftLabel",
        slides: [
          { id: "des-l1", capKey: "design.p1.l1.cap", descKey: "design.p1.l1.desc", artworkId: "design-p1-l1" },
          { id: "des-l2", capKey: "design.p1.l2.cap", descKey: "design.p1.l2.desc", artworkId: "design-p1-l2" },
          { id: "des-l3", capKey: "design.p1.l3.cap", descKey: "design.p1.l3.desc", artworkId: "design-p1-l3" }
        ]
      },
      {
        labelKey: "design.p1.rightLabel",
        slides: [
          { id: "des-r1", capKey: "design.p1.r1.cap", descKey: "design.p1.r1.desc", artworkId: "design-p1-r1" },
          { id: "des-r2", capKey: "design.p1.r2.cap", descKey: "design.p1.r2.desc", artworkId: "design-p1-r2" },
          { id: "des-r3", capKey: "design.p1.r3.cap", descKey: "design.p1.r3.desc", artworkId: "design-p1-r3" }
        ]
      }
    ]
  },
  {
    id: "hmtif-photo",
    orgKey: "design.p2.org",
    roleKey: "design.p2.role",
    year: "2025–2026",
    tagKey: "design.p2.tag",
    subKey: "design.p2.sub",
    descKey: "design.p2.desc",
    logoSrc: ASSETS.hmtifLogo,
    logoAlt: "Logo HMTIF UNPAS",
    logoContain: true,
    showcaseType: "strip",
    stripSlides: [
      {
        id: "des-s1",
        capKey: "design.p2.s1.cap",
        descKey: "design.p2.s1.desc",
        subText: "Fotografi · Tone Editing",
        imageSrc: ASSETS.profilePortrait,
        imageAlt: "Potret Wisuda Editorial"
      },
      {
        id: "des-s2",
        capKey: "design.p2.s2.cap",
        descKey: "design.p2.s2.desc",
        subText: "Fotografi · Pencahayaan",
        imageSrc: ASSETS.secondaryPortrait,
        imageAlt: "Dokumentasi Foto Wisuda"
      },
      {
        id: "des-s3",
        capKey: "design.p2.s3.cap",
        descKey: "design.p2.s3.desc",
        subText: "Desain Grafis · HMTIF UNPAS",
        imageSrc: ASSETS.posterNatalHmtif,
        imageAlt: "Poster Ucapan Natal dan Tahun Baru 2026 HMTIF UNPAS",
        imagePosition: "center"
      },
      { id: "des-s4", capKey: "design.p2.s4.cap", descKey: "design.p2.s4.desc", subText: "Publikasi Acara", artworkId: "design-p2-s4" },
      { id: "des-s5", capKey: "design.p2.s5.cap", descKey: "design.p2.s5.desc", subText: "Event Coverage", artworkId: "design-p2-s5" }
    ]
  }
];
