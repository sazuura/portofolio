# PRD — Website Portofolio Salma Az Zahra (React + Vite + Tailwind CSS + TypeScript)

## 1. Ringkasan Produk & Tujuan
Website portofolio pribadi **Salma Az Zahra** (Lulusan S1 Teknik Informatika Universitas Pasundan — *Creative Multimedia & Web Developer*) yang dibangun ulang menggunakan **React + Vite (terbaru) + TypeScript (`.tsx`) + Tailwind CSS v4**, dengan seluruh design system terpusat pada `src/App.css`, struktur **Atomic Design**, pemisahan ketat antara UI murni dan logika bisnis, serta pipeline pengujian otomatis sebelum deploy ke **Vercel**.

### Prinsip Arsitektur & Desain
1. **Pixel-Faithful Design:** Tampilan visual, 10 warna palet (`#6C503A`, `#2E2D2A`, `#281A18`, `#A8554A`, `#141416`, `#FCF6D4`, `#D5806F`, `#562B21`, `#C19E71`, `#F2C09D`), tipografi 3 font global (**`Cabinet Grotesk`** untuk display/heading, **`Stardom`** untuk aksen editorial/judul besar, dan **`Manrope`** untuk paragraf & UI), *ambient blurred orbs*, hero sejajar navbar, avatar + 4 sparkle, bio rata kanan-kiri, pil pendidikan (`Universitas Pasundan · Teknik Informatika · 2022–2026 · IPK 3,45/4,00`), marquee 10 skill ke kanan (hover shadow tanpa bounce), pil interest 2 warna selang-seling (`Video Editing` posisi ke-1), pengalaman 2 kartu (Diskominfotik KBB & Sparkle Motion), 4 folder kaca bertekstur grain, slider ber-vignette halus, grid video 3 kolom + modal player, dan transisi **Warm Skeleton Shimmer** saat ganti bahasa `ID ↔ EN`.
2. **Design System Terpusat (`src/App.css`):** Semua variabel `:root` dan `[data-theme="dark"]`, reset `@layer base`, keyframes marquee/ambient/twinkle, tekstur grain folder, dan mask pinggir slider tersimpan dalam `src/App.css`.
3. **Atomic Design + Separation of Concerns:**
   - `src/pages/` **tidak mengandung logika bisnis** (`useState`, `useEffect`, fetch, validasi, dsb.) dan murni hanya memanggil komponen *template* dan *organism*.
   - Logika bisnis ditempatkan di `src/hooks/`, `src/context/`, `src/services/`, dan `src/data/`.
   - Logika minor / pure stateless helpers ditempatkan di `src/utils/`.
   - Primitif UI seperti `Button`, `IconButton`, `Input`, `Textarea`, `Badge`, `Pill`, dan `ModalFrame` dibangun sebagai komponen *reusable*.
4. **Quality Gate Sebelum Deploy Vercel:** Setiap push/PR ke GitHub melewati **Typecheck → ESLint → Vitest Unit/Component Test → Vite Build → Playwright E2E** via GitHub Actions.

---

## 2. Ruang Lingkup Halaman & Routing

| Route | Halaman (`src/pages/`) | Deskripsi Konten |
| :--- | :--- | :--- |
| `/` | `HomePage` | Sticky Navbar, Hero (`2026`, `PORTOFOLIO`/`PORTFOLIO`, 5 bintang), Profil (`IMG_7100.jpg`, bio, `EduPill` IPK `3,45/4,00`), Skill & Tools marquee (10 tool, tanpa Photoshop/Premiere Pro), Interest (8 pil 2 warna, `Video Editing` pertama), Pengalaman (Diskominfotik KBB & Sparkle Motion), Karya (4 folder 3D kaca ber-grain), Kontak (tautan + form + toast), Footer. |
| `/karya/web-uiux` | `WebUiUxPage` | Dual-Panel Carousel (Aplikasi Penjadwalan Rapat: Frontend & UI / Backend & API) + Strip Carousel (Eksplorasi Web & UI/UX) + Lightbox Modal. |
| `/karya/game-design` | `GameDesignPage` | Dual-Panel Carousel (Proyek Pengembangan Game: Core Mechanics & Loop / Level & In-Game UI) + Strip Carousel (GDD & Prototyping) + Lightbox Modal. |
| `/karya/video-motion` | `VideoMotionPage` | Filter pill (`Semua`, `Music Video`, `Video Promosi`, `Reels`, `Lainnya`), 4 seksi terpisah dengan grid 3 kolom, embed YouTube live `https://www.youtube.com/embed/5gMwPD_Ih_4?si=n3hvERFr8JMAbStG` di kartu pertama Music Video, dan Video Player Modal (auto-unmount iframe saat ditutup). |
| `/karya/desain-foto` | `DesainFotoPage` | Dual-Panel Carousel (Diskominfotik Kab. Bandung Barat) + Strip Carousel dokumentasi foto & Kominfo HMTIF UNPAS (`IMG_7100.jpg`, `IMG_7099.jpg`) + Lightbox Modal. |

---

## 3. Tech Stack & Animasi

- **Framework & Build:** React 19, TypeScript (`.tsx`), Vite 6, React Router v7 (`react-router-dom`).
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + Design System terpusat di `src/App.css`.
- **Animasi / Motion (`motion/react` + CSS Keyframes):**
  - `AnimatePresence` + `motion.div` untuk transisi buka-tutup **LightboxModal**, **VideoPlayerModal**, **MobileDrawer**, dan **Toast**.
  - `layoutId` spring transition untuk perpindahan indikator aktif pada filter kategori video.
  - `whileInView` untuk *scroll reveal* seksi secara halus.
  - CSS `@keyframes` di `src/App.css` untuk marquee skill, kerlip bintang hero, dan ambient orbs (60fps di compositor thread).
  - `<MotionConfig reducedMotion="user">` untuk kepatuhan aksesibilitas.
- **Ikon & Aset:** `lucide-react` + aset lokal di `src/assets/img/`.

---

## 4. Struktur Folder (Atomic Design)

```text
src/
├── assets/img/              # Aset gambar & logo software
├── App.css                  # Design tokens, palette Light/Dark, fonts, layout & keyframe styles
├── index.css                # Tailwind CSS entry
├── main.tsx                 # Root providers (BrowserRouter, MotionConfig, Theme, Language)
├── App.tsx                  # Route definitions
├── types/                   # TypeScript interfaces & union types
├── data/                    # Data statis domain & kamus i18n ID/EN
├── utils/                   # Pure stateless helper functions (minor logic)
├── services/                # Domain services (storageService, contactService)
├── context/                 # ThemeContext & LanguageContext
├── hooks/                   # Custom React hooks (useCarousel, useModal, useVideoPortfolio, dll.)
├── components/
│   ├── atoms/               # Button, IconButton, Input, Textarea, Badge, Pill, Divider, Toast, dll.
│   ├── molecules/           # BrandLogo, EduPill, FolderCard, VideoCard, PanelCarousel, StripCarousel, dll.
│   ├── organisms/           # Navbar, HeroSection, ProfileSection, ExperienceSection, VideoPortfolioSection, dll.
│   └── templates/           # MainLayout, CategoryPageLayout
└── pages/                   # HomePage, WebUiUxPage, GameDesignPage, VideoMotionPage, DesainFotoPage
```

---

## 5. Pengujian, GitHub Actions CI & Deployment Vercel

1. **Typecheck & Lint:** `npm run typecheck` (`tsc --noEmit`) & `npm run lint` (`eslint .`).
2. **Unit & Component Tests (`npm run test` — Vitest + React Testing Library):**
   - Utilitas (`youtube.ts`), layanan (`contactService.ts`), komponen primitif (`atoms`), hook (`useVideoPortfolio`), serta context persistensi `ThemeContext` & `LanguageContext`.
3. **E2E Tests (`npm run test:e2e` — Playwright):**
   - Verifikasi konten beranda (IPK `3,45/4,00`, `Video Editing` ke-1, 10 skill, 2 pengalaman, 4 folder), persistensi tema & bahasa setelah reload, navigasi seluruh 4 rute `/karya/*`, filter + pemutar modal YouTube (`5gMwPD_Ih_4`) di `/karya/video-motion`, dan submit form kontak.
4. **GitHub Actions (`.github/workflows/ci.yml`):** Menjalankan *Typecheck → Lint → Unit Test → Production Build → Playwright E2E* sebelum merge/deploy.
5. **Vercel (`vercel.json`):** SPA rewrite `/(.*) -> /index.html` dan header keamanan HTTP.
