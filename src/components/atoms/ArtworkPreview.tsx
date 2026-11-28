import type { ArtworkId } from "../../types/portfolio";

export function ArtworkPreview({ id }: { id: ArtworkId }) {
  switch (id) {
    /* Org badges */
    case "org-logo-sa":
      return (
        <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
          <rect width="60" height="60" fill="#281A18" />
          <text x="30" y="37" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="20" fontWeight="800">SA</text>
        </svg>
      );
    case "org-logo-game":
      return (
        <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
          <rect width="60" height="60" fill="#562B21" />
          <circle cx="30" cy="30" r="16" fill="none" stroke="#FCF6D4" strokeWidth="2.5" strokeDasharray="10 4" />
          <circle cx="30" cy="30" r="7" fill="#F2C09D" />
        </svg>
      );
    case "org-logo-gdd":
      return (
        <svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
          <rect width="60" height="60" fill="#A8554A" />
          <rect x="16" y="14" width="28" height="32" rx="4" fill="#FCF6D4" />
          <line x1="22" y1="24" x2="38" y2="24" stroke="#562B21" strokeWidth="2.5" />
          <line x1="22" y1="32" x2="34" y2="32" stroke="#562B21" strokeWidth="2.5" />
        </svg>
      );

    /* Home Folder Peeks */
    case "web-peek-left":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#FCF6D4" />
          <rect x="10" y="14" width="100" height="18" rx="5" fill="#281A18" />
          <rect x="10" y="40" width="60" height="36" rx="6" fill="#F2C09D" />
          <rect x="76" y="40" width="34" height="36" rx="6" fill="#A8554A" />
          <rect x="10" y="84" width="100" height="10" rx="4" fill="#6C503A" fillOpacity="0.35" />
          <rect x="10" y="100" width="76" height="10" rx="4" fill="#6C503A" fillOpacity="0.2" />
        </svg>
      );
    case "web-peek-center":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#FDFBF1" />
          <rect x="0" y="0" width="34" height="132" fill="#281A18" />
          <circle cx="17" cy="22" r="6" fill="#D5806F" />
          <rect x="8" y="38" width="18" height="5" rx="2.5" fill="#FCF6D4" fillOpacity="0.7" />
          <rect x="8" y="49" width="14" height="5" rx="2.5" fill="#FCF6D4" fillOpacity="0.35" />
          <rect x="44" y="18" width="62" height="10" rx="5" fill="#281A18" />
          <rect x="44" y="36" width="64" height="36" rx="7" fill="#A8554A" />
          <rect x="52" y="46" width="36" height="6" rx="3" fill="#FCF6D4" />
          <rect x="44" y="80" width="30" height="34" rx="6" fill="#F2C09D" />
          <rect x="78" y="80" width="30" height="34" rx="6" fill="#C19E71" />
        </svg>
      );
    case "web-peek-right":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#281A18" />
          <circle cx="34" cy="36" r="14" fill="#C19E71" />
          <circle cx="86" cy="36" r="14" fill="#D5806F" />
          <path d="M48 36H72" stroke="#FCF6D4" strokeWidth="3" strokeDasharray="4 3" />
          <rect x="18" y="66" width="84" height="12" rx="4" fill="#562B21" />
          <rect x="18" y="84" width="84" height="12" rx="4" fill="#6C503A" />
          <text x="60" y="114" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="800">API · SQL</text>
        </svg>
      );
    case "game-peek-left":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#281A18" />
          <circle cx="60" cy="54" r="28" fill="none" stroke="#F2C09D" strokeWidth="4" strokeDasharray="14 6" />
          <circle cx="60" cy="54" r="12" fill="#D5806F" />
          <rect x="26" y="96" width="68" height="14" rx="7" fill="#C19E71" />
        </svg>
      );
    case "game-peek-center":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#FCF6D4" />
          <path d="M18 92C40 50 62 96 82 54C92 34 102 42 106 30" stroke="#A8554A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="18" cy="92" r="8" fill="#281A18" />
          <circle cx="60" cy="70" r="9" fill="#C19E71" />
          <circle cx="104" cy="34" r="9" fill="#D5806F" />
          <rect x="20" y="106" width="80" height="14" rx="7" fill="#562B21" />
        </svg>
      );
    case "game-peek-right":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#F2C09D" />
          <rect x="16" y="18" width="88" height="20" rx="6" fill="#281A18" />
          <rect x="16" y="46" width="40" height="40" rx="8" fill="#FDFBF1" />
          <rect x="64" y="46" width="40" height="40" rx="8" fill="#A8554A" />
          <rect x="16" y="94" width="88" height="18" rx="6" fill="#562B21" />
        </svg>
      );
    case "video-peek-left":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#141416" />
          <rect x="20" y="54" width="8" height="24" rx="4" fill="#C19E71" />
          <rect x="34" y="40" width="8" height="52" rx="4" fill="#F2C09D" />
          <rect x="48" y="30" width="8" height="72" rx="4" fill="#FCF6D4" />
          <rect x="62" y="44" width="8" height="44" rx="4" fill="#D5806F" />
          <rect x="76" y="36" width="8" height="60" rx="4" fill="#F2C09D" />
          <rect x="90" y="50" width="8" height="32" rx="4" fill="#A8554A" />
        </svg>
      );
    case "video-peek-center":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#281A18" />
          <circle cx="60" cy="54" r="30" fill="#A8554A" />
          <circle cx="60" cy="54" r="18" fill="#F2C09D" />
          <polygon points="55,44 71,54 55,64" fill="#281A18" />
          <line x1="16" y1="104" x2="104" y2="104" stroke="#6C503A" strokeWidth="2" />
          <rect x="30" y="99" width="10" height="10" transform="rotate(45 35 104)" fill="#FCF6D4" />
          <rect x="76" y="99" width="10" height="10" transform="rotate(45 81 104)" fill="#D5806F" />
        </svg>
      );
    case "video-peek-right":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#562B21" />
          <rect x="14" y="16" width="92" height="100" rx="10" fill="#2E2D2A" stroke="#C19E71" strokeWidth="2" />
          <circle cx="30" cy="30" r="4" fill="#D5806F" />
          <text x="60" y="72" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">Ae</text>
          <text x="60" y="92" textAnchor="middle" fill="#F2C09D" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9" fontWeight="700">MOTION</text>
        </svg>
      );
    case "design-peek-left":
      return (
        <svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="132" fill="#FCF6D4" />
          <rect x="14" y="16" width="92" height="58" rx="8" fill="#F2C09D" />
          <circle cx="60" cy="45" r="16" fill="#A8554A" />
          <rect x="14" y="84" width="66" height="9" rx="4.5" fill="#281A18" />
          <rect x="14" y="100" width="92" height="7" rx="3.5" fill="#6C503A" fillOpacity="0.45" />
        </svg>
      );

    /* Web & UI/UX Page */
    case "web-p1-l1":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#FCF6D4" />
          <rect x="24" y="22" width="432" height="256" rx="14" fill="#FDFBF1" stroke="#C19E71" strokeOpacity="0.45" />
          <rect x="24" y="22" width="96" height="256" rx="14" fill="#281A18" />
          <circle cx="52" cy="52" r="9" fill="#D5806F" />
          <rect x="42" y="78" width="58" height="9" rx="4.5" fill="#FCF6D4" fillOpacity="0.8" />
          <rect x="42" y="100" width="48" height="8" rx="4" fill="#FCF6D4" fillOpacity="0.4" />
          <rect x="42" y="120" width="54" height="8" rx="4" fill="#FCF6D4" fillOpacity="0.4" />
          <rect x="142" y="42" width="160" height="14" rx="7" fill="#281A18" />
          <rect x="142" y="70" width="290" height="72" rx="10" fill="#F2C09D" fillOpacity="0.38" />
          <rect x="158" y="88" width="110" height="11" rx="5.5" fill="#A8554A" />
          <rect x="158" y="110" width="180" height="9" rx="4.5" fill="#6C503A" fillOpacity="0.55" />
          <rect x="142" y="158" width="138" height="96" rx="10" fill="#A8554A" />
          <rect x="294" y="158" width="138" height="96" rx="10" fill="#C19E71" />
          <text x="211" y="212" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800">12 Rapat Aktif</text>
          <text x="363" y="212" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800">4 Ruangan</text>
        </svg>
      );
    case "web-p1-l2":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#F2C09D" fillOpacity="0.32" />
          <rect x="48" y="26" width="384" height="248" rx="16" fill="#FDFBF1" stroke="#C19E71" strokeOpacity="0.5" />
          <rect x="74" y="48" width="150" height="13" rx="6.5" fill="#281A18" />
          <rect x="74" y="80" width="332" height="34" rx="8" fill="#FCF6D4" stroke="#C19E71" strokeOpacity="0.5" />
          <rect x="74" y="128" width="158" height="34" rx="8" fill="#FCF6D4" stroke="#C19E71" strokeOpacity="0.5" />
          <rect x="248" y="128" width="158" height="34" rx="8" fill="#FCF6D4" stroke="#C19E71" strokeOpacity="0.5" />
          <rect x="74" y="176" width="332" height="44" rx="8" fill="#F2C09D" fillOpacity="0.28" />
          <rect x="74" y="232" width="136" height="28" rx="14" fill="#A8554A" />
          <text x="142" y="250" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700">SIMPAN JADWAL</text>
        </svg>
      );
    case "web-p1-l3":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#FCF6D4" />
          <rect x="38" y="28" width="404" height="244" rx="16" fill="#FDFBF1" stroke="#C19E71" strokeOpacity="0.45" />
          <rect x="62" y="50" width="356" height="48" rx="10" fill="#281A18" />
          <circle cx="90" cy="74" r="11" fill="#D5806F" />
          <rect x="112" y="69" width="144" height="10" rx="5" fill="#FCF6D4" />
          <rect x="62" y="114" width="356" height="48" rx="10" fill="#F2C09D" fillOpacity="0.38" />
          <circle cx="90" cy="138" r="11" fill="#A8554A" />
          <rect x="112" y="133" width="176" height="10" rx="5" fill="#281A18" />
          <rect x="62" y="178" width="356" height="48" rx="10" fill="#C19E71" fillOpacity="0.3" />
          <circle cx="90" cy="202" r="11" fill="#562B21" />
          <rect x="112" y="197" width="154" height="10" rx="5" fill="#281A18" />
        </svg>
      );
    case "web-p1-r1":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#281A18" />
          <rect x="34" y="48" width="124" height="122" rx="10" fill="#562B21" stroke="#C19E71" strokeWidth="1.5" />
          <rect x="178" y="48" width="124" height="122" rx="10" fill="#A8554A" stroke="#FCF6D4" strokeWidth="1.5" />
          <rect x="322" y="48" width="124" height="122" rx="10" fill="#6C503A" stroke="#F2C09D" strokeWidth="1.5" />
          <line x1="158" y1="108" x2="178" y2="108" stroke="#FCF6D4" strokeWidth="2.5" />
          <line x1="302" y1="108" x2="322" y2="108" stroke="#FCF6D4" strokeWidth="2.5" />
          <text x="96" y="76" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">users</text>
          <text x="240" y="76" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">meetings</text>
          <text x="384" y="76" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">rooms</text>
          <rect x="34" y="198" width="412" height="54" rx="10" fill="#141416" />
          <text x="240" y="230" textAnchor="middle" fill="#F2C09D" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700">MySQL Relational Schema · Foreign Key Integrity</text>
        </svg>
      );
    case "web-p1-r2":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#141416" />
          <rect x="36" y="34" width="408" height="232" rx="14" fill="#2E2D2A" stroke="#C19E71" strokeOpacity="0.4" />
          <rect x="58" y="58" width="106" height="26" rx="6" fill="#A8554A" />
          <text x="111" y="75" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="800">GET /api/schedule</text>
          <rect x="58" y="100" width="364" height="14" rx="4" fill="#FCF6D4" fillOpacity="0.16" />
          <rect x="58" y="124" width="290" height="14" rx="4" fill="#F2C09D" fillOpacity="0.25" />
          <rect x="58" y="156" width="106" height="26" rx="6" fill="#C19E71" />
          <text x="111" y="173" textAnchor="middle" fill="#141416" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="800">POST /api/book</text>
          <rect x="58" y="198" width="320" height="14" rx="4" fill="#FCF6D4" fillOpacity="0.16" />
          <rect x="58" y="222" width="240" height="14" rx="4" fill="#D5806F" fillOpacity="0.35" />
        </svg>
      );
    case "web-p1-r3":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#562B21" />
          <rect x="44" y="38" width="392" height="224" rx="14" fill="#FCF6D4" />
          <rect x="74" y="160" width="44" height="72" rx="6" fill="#C19E71" />
          <rect x="144" y="120" width="44" height="112" rx="6" fill="#A8554A" />
          <rect x="214" y="96" width="44" height="136" rx="6" fill="#281A18" />
          <rect x="284" y="138" width="44" height="94" rx="6" fill="#D5806F" />
          <rect x="354" y="80" width="44" height="152" rx="6" fill="#562B21" />
          <text x="74" y="72" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">Rekap Agenda &amp; Okupansi</text>
        </svg>
      );
    case "web-p2-s1":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#FAF9F6" />
          <rect x="22" y="26" width="216" height="52" rx="12" fill="#281A18" />
          <rect x="22" y="88" width="102" height="52" rx="12" fill="#A8554A" />
          <rect x="136" y="88" width="102" height="52" rx="12" fill="#C19E71" />
          <rect x="22" y="150" width="102" height="52" rx="12" fill="#F2C09D" />
          <rect x="136" y="150" width="102" height="52" rx="12" fill="#FCF6D4" stroke="#C19E71" />
          <rect x="22" y="216" width="216" height="42" rx="12" fill="#562B21" />
          <text x="130" y="242" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700">Design Tokens</text>
        </svg>
      );
    case "web-p2-s2":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#FCF6D4" />
          <circle cx="205" cy="54" r="74" fill="#F2C09D" fillOpacity="0.7" />
          <rect x="24" y="44" width="60" height="20" rx="10" fill="#A8554A" />
          <text x="24" y="128" fill="#281A18" fontFamily="Montserrat, sans-serif" fontSize="28" fontWeight="900">EDITORIAL</text>
          <rect x="24" y="154" width="212" height="10" rx="5" fill="#6C503A" fillOpacity="0.5" />
          <rect x="24" y="174" width="164" height="10" rx="5" fill="#6C503A" fillOpacity="0.35" />
          <rect x="24" y="206" width="120" height="36" rx="18" fill="#281A18" />
        </svg>
      );
    case "web-p2-s3":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#F2C09D" fillOpacity="0.35" />
          <rect x="66" y="24" width="128" height="238" rx="22" fill="#281A18" />
          <rect x="76" y="40" width="108" height="206" rx="14" fill="#FAF9F6" />
          <rect x="88" y="58" width="84" height="44" rx="8" fill="#A8554A" />
          <rect x="88" y="112" width="84" height="58" rx="8" fill="#FCF6D4" stroke="#C19E71" />
          <rect x="88" y="180" width="84" height="44" rx="8" fill="#562B21" />
        </svg>
      );
    case "web-p2-s4":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#281A18" />
          <rect x="28" y="54" width="204" height="56" rx="14" fill="#562B21" stroke="#C19E71" />
          <rect x="28" y="128" width="204" height="56" rx="14" fill="#A8554A" />
          <rect x="28" y="202" width="204" height="42" rx="21" fill="#FCF6D4" />
          <text x="130" y="228" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800">Folder Frosted UI</text>
        </svg>
      );
    case "web-p2-s5":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="130" height="286" fill="#FAF9F6" />
          <rect x="130" width="130" height="286" fill="#141416" />
          <circle cx="130" cy="143" r="46" fill="#C19E71" />
          <path d="M130 97A46 46 0 0 1 130 189Z" fill="#281A18" />
          <text x="65" y="246" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800">LIGHT</text>
          <text x="195" y="246" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800">DARK</text>
        </svg>
      );

    /* Game Design Page */
    case "game-p1-l1":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#281A18" />
          <circle cx="240" cy="148" r="82" fill="none" stroke="#C19E71" strokeWidth="4" strokeDasharray="16 8" />
          <rect x="64" y="124" width="112" height="46" rx="12" fill="#A8554A" />
          <rect x="184" y="42" width="112" height="46" rx="12" fill="#F2C09D" />
          <rect x="304" y="124" width="112" height="46" rx="12" fill="#562B21" stroke="#FCF6D4" />
          <rect x="184" y="208" width="112" height="46" rx="12" fill="#FCF6D4" />
          <text x="120" y="151" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">EXPLORE</text>
          <text x="240" y="69" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">CHALLENGE</text>
          <text x="360" y="151" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">REWARD</text>
          <text x="240" y="235" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">UPGRADE</text>
        </svg>
      );
    case "game-p1-l2":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#FCF6D4" />
          <path d="M64 210C124 126 176 206 238 122C294 52 356 146 414 82" stroke="#A8554A" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="10 7" />
          <circle cx="64" cy="210" r="14" fill="#281A18" />
          <circle cx="238" cy="122" r="16" fill="#C19E71" />
          <circle cx="414" cy="82" r="15" fill="#D5806F" />
          <rect x="150" y="230" width="180" height="36" rx="18" fill="#562B21" />
          <text x="240" y="253" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700">QUEST PROGRESSION</text>
        </svg>
      );
    case "game-p1-l3":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#562B21" />
          <rect x="44" y="42" width="392" height="216" rx="14" fill="#FDFBF1" />
          <polyline points="72,216 148,184 224,158 302,114 396,76" fill="none" stroke="#A8554A" strokeWidth="5" strokeLinecap="round" />
          <polyline points="72,226 148,202 224,182 302,150 396,124" fill="none" stroke="#C19E71" strokeWidth="4" strokeDasharray="6 5" />
          <text x="72" y="76" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800">Balancing &amp; Difficulty Curve</text>
        </svg>
      );
    case "game-p1-r1":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#F2C09D" fillOpacity="0.38" />
          <rect x="34" y="28" width="412" height="244" rx="14" fill="#FDFBF1" stroke="#C19E71" strokeOpacity="0.5" />
          <rect x="58" y="54" width="110" height="80" rx="10" fill="#281A18" />
          <rect x="188" y="54" width="110" height="80" rx="10" fill="#A8554A" />
          <rect x="318" y="54" width="104" height="80" rx="10" fill="#C19E71" />
          <rect x="58" y="156" width="364" height="90" rx="12" fill="#FCF6D4" stroke="#C19E71" />
          <text x="240" y="206" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">Stage Blockout &amp; Pacing Grid</text>
        </svg>
      );
    case "game-p1-r2":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#141416" />
          <rect x="30" y="24" width="164" height="28" rx="14" fill="#A8554A" />
          <rect x="330" y="24" width="120" height="28" rx="14" fill="#C19E71" />
          <circle cx="240" cy="154" r="48" fill="#562B21" stroke="#F2C09D" strokeWidth="3" />
          <rect x="130" y="234" width="220" height="36" rx="10" fill="#2E2D2A" stroke="#FCF6D4" strokeOpacity="0.35" />
          <text x="240" y="256" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700">IN-GAME HUD LAYOUT</text>
        </svg>
      );
    case "game-p1-r3":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#281A18" />
          <rect x="48" y="34" width="384" height="232" rx="16" fill="#2E2D2A" stroke="#C19E71" />
          <rect x="74" y="64" width="70" height="70" rx="10" fill="#A8554A" />
          <rect x="158" y="64" width="70" height="70" rx="10" fill="#C19E71" />
          <rect x="242" y="64" width="70" height="70" rx="10" fill="#F2C09D" />
          <rect x="326" y="64" width="70" height="70" rx="10" fill="#562B21" />
          <rect x="74" y="156" width="322" height="76" rx="10" fill="#141416" />
          <text x="235" y="199" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="700">Inventory &amp; Menu Navigasi</text>
        </svg>
      );
    case "game-p2-s1":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#281A18" />
          <circle cx="130" cy="112" r="52" fill="#A8554A" />
          <circle cx="130" cy="112" r="24" fill="#FCF6D4" />
          <rect x="34" y="194" width="192" height="52" rx="12" fill="#562B21" />
          <text x="130" y="225" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">Worldbuilding</text>
        </svg>
      );
    case "game-p2-s2":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#FCF6D4" />
          <rect x="30" y="34" width="200" height="44" rx="10" fill="#281A18" />
          <rect x="30" y="96" width="92" height="44" rx="10" fill="#C19E71" />
          <rect x="138" y="96" width="92" height="44" rx="10" fill="#A8554A" />
          <rect x="30" y="160" width="200" height="84" rx="12" fill="#F2C09D" />
          <text x="130" y="206" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800">Dialogue Tree</text>
        </svg>
      );
    case "game-p2-s3":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#F2C09D" fillOpacity="0.4" />
          <rect x="28" y="36" width="204" height="58" rx="10" fill="#562B21" />
          <rect x="28" y="114" width="204" height="58" rx="10" fill="#281A18" />
          <rect x="28" y="192" width="204" height="58" rx="10" fill="#A8554A" />
          <text x="130" y="226" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800">UI Flow States</text>
        </svg>
      );
    case "game-p2-s4":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#562B21" />
          <rect x="34" y="40" width="192" height="196" rx="14" fill="#FDFBF1" />
          <path d="M56 176L104 128L142 152L204 82" fill="none" stroke="#A8554A" strokeWidth="5" strokeLinecap="round" />
          <circle cx="204" cy="82" r="8" fill="#281A18" />
        </svg>
      );

    /* Desain & Foto Page */
    case "design-p1-l1":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#FCF6D4" />
          <rect x="44" y="24" width="176" height="252" rx="14" fill="#FDFBF1" stroke="#C19E71" />
          <rect x="62" y="42" width="140" height="106" rx="10" fill="#A8554A" />
          <circle cx="132" cy="95" r="28" fill="#FCF6D4" />
          <rect x="62" y="166" width="112" height="12" rx="6" fill="#281A18" />
          <rect x="62" y="188" width="140" height="9" rx="4.5" fill="#6C503A" fillOpacity="0.45" />
          <rect x="248" y="34" width="188" height="232" rx="14" fill="#281A18" />
          <text x="342" y="140" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">PUBLIKASI</text>
          <text x="342" y="164" textAnchor="middle" fill="#F2C09D" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700">DISKOMINFOTIK KBB</text>
        </svg>
      );
    case "design-p1-l2":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#F2C09D" fillOpacity="0.35" />
          <rect x="42" y="28" width="396" height="244" rx="16" fill="#FDFBF1" stroke="#C19E71" />
          <rect x="74" y="168" width="48" height="72" rx="6" fill="#C19E71" />
          <rect x="148" y="128" width="48" height="112" rx="6" fill="#A8554A" />
          <rect x="222" y="96" width="48" height="144" rx="6" fill="#281A18" />
          <rect x="296" y="138" width="48" height="102" rx="6" fill="#D5806F" />
          <text x="74" y="72" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="15" fontWeight="800">Infografis Data Daerah</text>
        </svg>
      );
    case "design-p1-l3":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#562B21" />
          <rect x="34" y="64" width="412" height="172" rx="14" fill="#FCF6D4" />
          <rect x="56" y="88" width="124" height="124" rx="12" fill="#A8554A" />
          <rect x="200" y="102" width="214" height="22" rx="11" fill="#281A18" />
          <rect x="200" y="138" width="180" height="14" rx="7" fill="#6C503A" fillOpacity="0.55" />
          <rect x="200" y="166" width="144" height="14" rx="7" fill="#C19E71" />
        </svg>
      );
    case "design-p1-r1":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#FAF9F6" />
          <rect x="34" y="42" width="128" height="216" rx="12" fill="#281A18" />
          <rect x="176" y="42" width="128" height="216" rx="12" fill="#A8554A" />
          <rect x="318" y="42" width="128" height="216" rx="12" fill="#C19E71" />
          <text x="98" y="154" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">SLIDE 1</text>
          <text x="240" y="154" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">SLIDE 2</text>
          <text x="382" y="154" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="800">SLIDE 3</text>
        </svg>
      );
    case "design-p1-r2":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#281A18" />
          <rect x="108" y="28" width="264" height="244" rx="16" fill="#FCF6D4" />
          <rect x="132" y="54" width="216" height="44" rx="10" fill="#562B21" />
          <rect x="132" y="116" width="216" height="90" rx="10" fill="#F2C09D" fillOpacity="0.55" />
          <rect x="132" y="224" width="120" height="22" rx="11" fill="#A8554A" />
        </svg>
      );
    case "design-p1-r3":
      return (
        <svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="300" fill="#A8554A" />
          <circle cx="240" cy="150" r="96" fill="#FCF6D4" />
          <text x="240" y="144" textAnchor="middle" fill="#281A18" fontFamily="Montserrat, sans-serif" fontSize="22" fontWeight="900">CAMPAIGN</text>
          <text x="240" y="168" textAnchor="middle" fill="#A8554A" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="800">EDITORIAL SERIES</text>
        </svg>
      );
    case "design-p2-s3":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#562B21" />
          <rect x="28" y="34" width="204" height="122" rx="12" fill="#FCF6D4" />
          <circle cx="130" cy="95" r="32" fill="#A8554A" />
          <text x="130" y="198" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="800">HMTIF UNPAS</text>
          <text x="130" y="222" textAnchor="middle" fill="#F2C09D" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700">KOMINFO 2025–2026</text>
        </svg>
      );
    case "design-p2-s4":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#FCF6D4" />
          <rect x="30" y="32" width="200" height="114" rx="12" fill="#F2C09D" />
          <rect x="30" y="164" width="144" height="14" rx="7" fill="#281A18" />
          <rect x="30" y="190" width="200" height="10" rx="5" fill="#6C503A" fillOpacity="0.45" />
          <rect x="30" y="216" width="112" height="32" rx="16" fill="#A8554A" />
        </svg>
      );
    case "design-p2-s5":
      return (
        <svg viewBox="0 0 260 286" xmlns="http://www.w3.org/2000/svg">
          <rect width="260" height="286" fill="#281A18" />
          <rect x="40" y="64" width="180" height="146" rx="20" fill="#141416" stroke="#D5806F" strokeWidth="3" />
          <circle cx="130" cy="137" r="42" fill="#2E2D2A" stroke="#C19E71" strokeWidth="3" />
          <circle cx="142" cy="125" r="8" fill="#FCF6D4" fillOpacity="0.7" />
        </svg>
      );

    /* Video & Motion Thumbnails */
    case "video-mv-2":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#281A18" />
          <circle cx="386" cy="52" r="88" fill="#A8554A" fillOpacity="0.32" />
          <rect x="44" y="102" width="16" height="66" rx="8" fill="#C19E71" />
          <rect x="76" y="72" width="16" height="126" rx="8" fill="#F2C09D" />
          <rect x="108" y="88" width="16" height="94" rx="8" fill="#FCF6D4" />
          <rect x="140" y="54" width="16" height="162" rx="8" fill="#D5806F" />
          <rect x="172" y="82" width="16" height="106" rx="8" fill="#FCF6D4" />
          <text x="330" y="132" textAnchor="middle" fill="#FCF6D4" fontFamily="Montserrat, sans-serif" fontSize="24" fontWeight="900">LYRIC MV</text>
          <text x="330" y="158" textAnchor="middle" fill="#F2C09D" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" letterSpacing="2">AFTER EFFECTS</text>
        </svg>
      );
    case "video-mv-3":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#562B21" />
          <rect y="0" width="480" height="28" fill="#141416" />
          <rect y="242" width="480" height="28" fill="#141416" />
          <circle cx="170" cy="135" r="56" fill="#F2C09D" fillOpacity="0.85" />
          <circle cx="300" cy="135" r="56" fill="#A8554A" />
          <text x="240" y="210" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" letterSpacing="2">CINEMATIC PERFORMANCE CUT</text>
        </svg>
      );
    case "video-pr-1":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#FCF6D4" />
          <circle cx="110" cy="135" r="76" fill="#F2C09D" />
          <circle cx="110" cy="135" r="42" fill="#A8554A" />
          <rect x="214" y="84" width="212" height="26" rx="13" fill="#281A18" />
          <rect x="214" y="124" width="166" height="18" rx="9" fill="#C19E71" />
          <rect x="214" y="156" width="124" height="18" rx="9" fill="#A8554A" fillOpacity="0.7" />
        </svg>
      );
    case "video-pr-2":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#2E2D2A" />
          <rect x="34" y="34" width="412" height="202" rx="16" fill="#281A18" stroke="#C19E71" strokeWidth="2" />
          <text x="240" y="128" textAnchor="middle" fill="#FCF6D4" fontFamily="Montserrat, sans-serif" fontSize="30" fontWeight="900">EVENT TEASER</text>
          <text x="240" y="160" textAnchor="middle" fill="#D5806F" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800" letterSpacing="3">HMTIF UNPAS · KOMINFO</text>
        </svg>
      );
    case "video-pr-3":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#A8554A" />
          <circle cx="240" cy="135" r="84" fill="#FCF6D4" />
          <rect x="190" y="92" width="100" height="86" rx="14" fill="#281A18" />
          <circle cx="240" cy="135" r="22" fill="#F2C09D" />
        </svg>
      );
    case "video-rl-1":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#141416" />
          <rect x="176" y="18" width="128" height="234" rx="18" fill="#562B21" stroke="#F2C09D" strokeWidth="2" />
          <circle cx="240" cy="112" r="28" fill="#A8554A" />
          <rect x="200" y="162" width="80" height="12" rx="6" fill="#FCF6D4" />
          <rect x="212" y="184" width="56" height="10" rx="5" fill="#C19E71" />
        </svg>
      );
    case "video-rl-2":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#281A18" />
          <rect x="114" y="24" width="110" height="222" rx="16" fill="#A8554A" stroke="#FCF6D4" strokeOpacity="0.4" />
          <rect x="256" y="24" width="110" height="222" rx="16" fill="#C19E71" stroke="#FCF6D4" strokeOpacity="0.4" />
          <text x="169" y="142" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800">CLIP A</text>
          <text x="311" y="142" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="800">CLIP B</text>
        </svg>
      );
    case "video-rl-3":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#F2C09D" />
          <rect x="176" y="18" width="128" height="234" rx="18" fill="#281A18" />
          <rect x="192" y="38" width="96" height="122" rx="10" fill="#D5806F" />
          <text x="240" y="196" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="12" fontWeight="800">AFTERMOVIE</text>
          <text x="240" y="216" textAnchor="middle" fill="#C19E71" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700">VERTICAL RECAP</text>
        </svg>
      );
    case "video-ot-1":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#562B21" />
          <text x="240" y="132" textAnchor="middle" fill="#FCF6D4" fontFamily="Montserrat, sans-serif" fontSize="40" fontWeight="900">KINETIC</text>
          <text x="240" y="166" textAnchor="middle" fill="#F2C09D" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700" letterSpacing="4">TYPOGRAPHY STUDY</text>
        </svg>
      );
    case "video-ot-2":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#281A18" />
          <circle cx="240" cy="135" r="68" fill="#A8554A" />
          <circle cx="240" cy="135" r="40" fill="#FCF6D4" />
          <text x="240" y="142" textAnchor="middle" fill="#281A18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="18" fontWeight="900">LOGO</text>
        </svg>
      );
    case "video-ot-3":
      return (
        <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="270" fill="#141416" />
          <rect x="52" y="42" width="376" height="186" rx="16" fill="#2E2D2A" stroke="#D5806F" strokeWidth="2" />
          <line x1="78" y1="186" x2="402" y2="186" stroke="#6C503A" strokeWidth="2" />
          <rect x="136" y="178" width="16" height="16" transform="rotate(45 144 186)" fill="#FCF6D4" />
          <rect x="232" y="178" width="16" height="16" transform="rotate(45 240 186)" fill="#D5806F" />
          <rect x="328" y="178" width="16" height="16" transform="rotate(45 336 186)" fill="#C19E71" />
          <text x="240" y="124" textAnchor="middle" fill="#FCF6D4" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="16" fontWeight="800">EXPERIMENTAL MOTION</text>
        </svg>
      );
  }
}
