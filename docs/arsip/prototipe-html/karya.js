(function () {
  "use strict";

  const baseTranslations = {
    id: {
      "nav.profile": "Profil",
      "nav.experience": "Pengalaman",
      "nav.works": "Karya",
      "nav.contact": "Kontak",
      "works.kicker": "KARYA",
      "page.back": "Kembali",
      "video.watchYt": "Tonton di YouTube ↗",
      "video.placeholderHint": "Slot pratinjau video siap dipasangkan tautan YouTube / video Anda.",
      "footer.copy": "© 2026 Salma Az Zahra · Portofolio"
    },
    en: {
      "nav.profile": "Profile",
      "nav.experience": "Experience",
      "nav.works": "Works",
      "nav.contact": "Contact",
      "works.kicker": "WORKS",
      "page.back": "Back",
      "video.watchYt": "Watch on YouTube ↗",
      "video.placeholderHint": "Video preview slot ready for your YouTube embed or reel link.",
      "footer.copy": "© 2026 Salma Az Zahra · Portfolio"
    }
  };

  const pageDict = window.PAGE_TRANSLATIONS || { id: {}, en: {} };
  const merged = {
    id: Object.assign({}, baseTranslations.id, pageDict.id || {}),
    en: Object.assign({}, baseTranslations.en, pageDict.en || {})
  };

  const rootEl = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggle");
  const langButtons = document.querySelectorAll(".lang-btn");
  const navLinks = document.querySelectorAll(".nav-link");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const lightbox = document.getElementById("lightboxModal");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");

  const videoModal = document.getElementById("videoModal");
  const videoModalClose = document.getElementById("videoModalClose");
  const videoModalPlayer = document.getElementById("videoModalPlayer");
  const videoModalCat = document.getElementById("videoModalCat");
  const videoModalTitle = document.getElementById("videoModalTitle");
  const videoModalDesc = document.getElementById("videoModalDesc");
  const videoModalTools = document.getElementById("videoModalTools");
  const videoModalYoutube = document.getElementById("videoModalYoutube");

  let currentLang = localStorage.getItem("salma_portfolio_lang") || "id";
  let currentTheme = localStorage.getItem("salma_portfolio_theme") || "light";
  let lastTriggerEl = null;

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    rootEl.setAttribute("data-theme", currentTheme);
    localStorage.setItem("salma_portfolio_theme", currentTheme);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    rootEl.setAttribute("lang", currentLang);
    localStorage.setItem("salma_portfolio_lang", currentLang);
    const dict = merged[currentLang];

    if (dict["page.docTitle"]) {
      document.title = dict["page.docTitle"];
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update active panel captions when switching language
    document.querySelectorAll("[data-panel-carousel]").forEach((carousel) => {
      const activeSlide = carousel.querySelector(".panel-slide.is-active");
      const captionEl = carousel.querySelector(".panel-caption");
      if (activeSlide && captionEl) {
        const capKey = activeSlide.getAttribute("data-cap-key");
        if (capKey && dict[capKey] !== undefined) {
          captionEl.textContent = dict[capKey];
        }
      }
    });
  }

  function openLightbox(triggerEl) {
    if (!lightbox) return;
    lastTriggerEl = triggerEl;
    const dict = merged[currentLang];
    const titleKey = triggerEl.getAttribute("data-cap-key");
    const descKey = triggerEl.getAttribute("data-desc-key");

    const titleText =
      (titleKey && dict[titleKey]) ||
      triggerEl.getAttribute("data-title") ||
      "";
    const descText =
      (descKey && dict[descKey]) ||
      triggerEl.getAttribute("data-desc") ||
      "";

    lightboxMedia.innerHTML = "";
    const imgEl = triggerEl.querySelector("img");
    const svgEl = triggerEl.querySelector("svg");
    if (imgEl) {
      const cloneImg = document.createElement("img");
      cloneImg.src = imgEl.getAttribute("src");
      cloneImg.alt = titleText;
      lightboxMedia.appendChild(cloneImg);
    } else if (svgEl) {
      lightboxMedia.appendChild(svgEl.cloneNode(true));
    }

    lightboxTitle.textContent = titleText;
    lightboxDesc.textContent = descText;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTriggerEl) {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function openVideoModal(cardEl) {
    if (!videoModal) return;
    lastTriggerEl = cardEl;
    const dict = merged[currentLang];

    const catKey = cardEl.getAttribute("data-cat-key");
    const titleKey = cardEl.getAttribute("data-title-key");
    const descKey = cardEl.getAttribute("data-desc-key");
    const catText = (catKey && dict[catKey]) || "";
    const titleText = (titleKey && dict[titleKey]) || "";
    const descText = (descKey && dict[descKey]) || "";

    const embedUrl = (cardEl.getAttribute("data-video-embed") || "").trim();
    const youtubeUrl = (cardEl.getAttribute("data-youtube-url") || "").trim();
    const toolsRaw = cardEl.getAttribute("data-tools") || "";

    videoModalPlayer.innerHTML = "";
    if (embedUrl) {
      const iframe = document.createElement("iframe");
      const sep = embedUrl.includes("?") ? "&" : "?";
      iframe.src = `${embedUrl}${sep}autoplay=1&rel=0`;
      iframe.title = titleText || "Video Player";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allowFullscreen = true;
      videoModalPlayer.appendChild(iframe);
    } else {
      const thumbImg = cardEl.querySelector(".video-thumb img");
      const thumbSvg = cardEl.querySelector(".video-thumb svg");
      if (thumbImg) {
        const cloneImg = document.createElement("img");
        cloneImg.src = thumbImg.getAttribute("src");
        cloneImg.alt = titleText;
        videoModalPlayer.appendChild(cloneImg);
      } else if (thumbSvg) {
        videoModalPlayer.appendChild(thumbSvg.cloneNode(true));
      }
      const overlay = document.createElement("div");
      overlay.className = "video-placeholder-overlay";
      overlay.innerHTML =
        '<div class="video-placeholder-icon" aria-hidden="true">' +
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19" /></svg>' +
        "</div>";
      const hintP = document.createElement("p");
      hintP.className = "video-placeholder-text";
      hintP.textContent = dict["video.placeholderHint"] || "";
      overlay.appendChild(hintP);
      videoModalPlayer.appendChild(overlay);
    }

    if (videoModalCat) videoModalCat.textContent = catText;
    if (videoModalTitle) videoModalTitle.textContent = titleText;
    if (videoModalDesc) videoModalDesc.textContent = descText;

    if (videoModalTools) {
      videoModalTools.innerHTML = "";
      toolsRaw
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((tool) => {
          const span = document.createElement("span");
          span.className = "tool-chip";
          span.textContent = tool;
          videoModalTools.appendChild(span);
        });
    }

    if (videoModalYoutube) {
      if (youtubeUrl) {
        videoModalYoutube.href = youtubeUrl;
        videoModalYoutube.classList.remove("is-hidden");
      } else {
        videoModalYoutube.removeAttribute("href");
        videoModalYoutube.classList.add("is-hidden");
      }
    }

    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (videoModalClose) videoModalClose.focus();
  }

  function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.remove("open");
    videoModal.setAttribute("aria-hidden", "true");
    if (videoModalPlayer) videoModalPlayer.innerHTML = "";
    document.body.style.overflow = "";
    if (lastTriggerEl) {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  // Dual-panel carousels (Ref Gambar 2)
  document.querySelectorAll("[data-panel-carousel]").forEach((carousel) => {
    const slides = [...carousel.querySelectorAll(".panel-slide")];
    const dots = [...carousel.querySelectorAll(".panel-dot")];
    const prevBtn = carousel.querySelector(".carousel-arrow--prev");
    const nextBtn = carousel.querySelector(".carousel-arrow--next");
    const captionEl = carousel.querySelector(".panel-caption");
    let index = 0;

    function render(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
      dots.forEach((d, i) => {
        d.classList.toggle("is-active", i === index);
        d.setAttribute("aria-selected", String(i === index));
      });
      if (captionEl) {
        const capKey = slides[index].getAttribute("data-cap-key");
        const dict = merged[currentLang];
        if (capKey && dict[capKey] !== undefined) {
          captionEl.textContent = dict[capKey];
        }
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => render(index - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => render(index + 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => render(i)));
    slides.forEach((slide) => {
      slide.addEventListener("click", () => openLightbox(slide));
    });
    render(0);
  });

  // Horizontal strip carousels (Ref Gambar 4)
  document.querySelectorAll("[data-strip-carousel]").forEach((strip) => {
    const track = strip.querySelector(".strip-track");
    const cards = [...strip.querySelectorAll(".strip-card")];
    const prevBtn = strip.querySelector(".carousel-arrow--prev");
    const nextBtn = strip.querySelector(".carousel-arrow--next");
    let activeIdx = Math.min(1, Math.max(0, cards.length - 1));

    function focusCard(nextIdx) {
      if (!cards.length) return;
      activeIdx = (nextIdx + cards.length) % cards.length;
      cards.forEach((c, i) => c.classList.toggle("is-active", i === activeIdx));
      if (track) {
        const target = cards[activeIdx];
        const offset = target.offsetLeft - (track.clientWidth - target.clientWidth) / 2;
        track.scrollTo({ left: Math.max(0, offset), behavior: "smooth" });
      }
    }

    if (prevBtn) prevBtn.addEventListener("click", () => focusCard(activeIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => focusCard(activeIdx + 1));
    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        cards.forEach((c, idx) => c.classList.toggle("is-active", idx === i));
        activeIdx = i;
        openLightbox(card);
      });
    });
    if (cards.length) {
      cards.forEach((c, i) => c.classList.toggle("is-active", i === activeIdx));
    }
  });

  // Video category filter & modal bindings (karya-video-motion.html)
  const videoFilterBtns = document.querySelectorAll("[data-video-filter]");
  const videoSections = document.querySelectorAll("[data-video-section]");
  const videoDividers = document.querySelectorAll(".video-section-divider");
  const videoCards = document.querySelectorAll("[data-video-card]");

  if (videoFilterBtns.length && videoSections.length) {
    videoFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-video-filter");
        videoFilterBtns.forEach((b) => {
          const isMatch = b === btn;
          b.classList.toggle("active", isMatch);
          b.setAttribute("aria-pressed", String(isMatch));
        });
        videoSections.forEach((sec) => {
          const show = selected === "all" || sec.getAttribute("data-video-section") === selected;
          sec.classList.toggle("is-hidden", !show);
        });
        videoDividers.forEach((div) => {
          div.classList.toggle("is-hidden", selected !== "all");
        });
      });
    });
  }

  videoCards.forEach((card) => {
    card.addEventListener("click", () => openVideoModal(card));
  });

  if (videoModalClose) videoModalClose.addEventListener("click", closeVideoModal);
  if (videoModal) {
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light");
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", String(open));
      mobileDrawer.setAttribute("aria-hidden", String(!open));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileDrawer.classList.contains("open")) {
          mobileDrawer.classList.remove("open");
          hamburgerBtn.setAttribute("aria-expanded", "false");
          mobileDrawer.setAttribute("aria-hidden", "true");
        }
      });
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (videoModal && videoModal.classList.contains("open")) closeVideoModal();
      if (lightbox && lightbox.classList.contains("open")) closeLightbox();
    }
  });

  if ("IntersectionObserver" in window) {
    const revObs = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          revObs.unobserve(en.target);
        }
      }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  }

  applyTheme(currentTheme);
  applyLanguage(currentLang);
})();
