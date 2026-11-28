import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useLanguage } from "../../hooks/useLanguage";
import { cn } from "../../utils/cn";
import { scrollToSectionId } from "../../utils/scroll";
import { IconButton } from "../atoms/IconButton";
import { TranslatableText } from "../atoms/TranslatableText";
import { BrandLogo } from "../molecules/BrandLogo";
import { LanguageSwitch } from "../molecules/LanguageSwitch";
import { ThemeToggle } from "../molecules/ThemeToggle";

const NAV_ITEMS = [
  { id: "profile", labelKey: "nav.profile" },
  { id: "experience", labelKey: "nav.experience" },
  { id: "works", labelKey: "nav.works" },
  { id: "contact", labelKey: "nav.contact" }
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const { t } = useLanguage();
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isKaryaRoute = location.pathname.startsWith("/karya/");
  const activeSection = useActiveSection(SECTION_IDS, isHome);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    setDrawerOpen(false);
    if (isHome) {
      scrollToSectionId(sectionId);
    }
  };

  const isNavItemActive = (sectionId: string) => {
    if (isKaryaRoute && sectionId === "works") return true;
    return isHome && activeSection === sectionId;
  };

  return (
    <header
      className="sticky top-0 z-[100] h-[70px] border-b border-[var(--border)] backdrop-blur-[8px] transition-colors duration-300"
      style={{ backgroundColor: "var(--navbar-bg)" }}
    >
      <div className="w-full max-w-[1120px] mx-auto px-6 h-full flex items-center justify-between gap-5">
        <BrandLogo onClick={() => setDrawerOpen(false)} />

        <div className="flex items-center gap-7">
          <nav aria-label="Navigasi Utama">
            <ul className="hidden md:flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    className={cn(
                      "nav-link-underline relative text-[0.88rem] font-semibold py-[5px] transition-colors",
                      isNavItemActive(item.id)
                        ? "active text-[var(--ink)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--ink)]"
                    )}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    <TranslatableText>{t(item.labelKey)}</TranslatableText>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <LanguageSwitch />
            <ThemeToggle />
            <IconButton
              variant="hamburger"
              id="hamburgerBtn"
              aria-label="Buka menu"
              aria-expanded={drawerOpen}
              aria-controls="mobileDrawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              {drawerOpen ? <X size={17} /> : <Menu size={17} />}
            </IconButton>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <m.div
            id="mobileDrawer"
            className="fixed top-[70px] inset-x-0 z-[99] bg-[var(--bg-page)] border-b border-[var(--border)] px-6 pt-[18px] pb-6 flex flex-col gap-3 shadow-[var(--shadow-md)]"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                className={cn(
                  "text-base font-semibold py-2 border-b border-[var(--border)] transition-colors",
                  isNavItemActive(item.id) ? "text-[var(--ink)]" : "text-[var(--text-secondary)]"
                )}
                onClick={() => handleLinkClick(item.id)}
              >
                <TranslatableText>{t(item.labelKey)}</TranslatableText>
              </Link>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
