import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useLanguage } from "../../hooks/useLanguage";
import { cn } from "../../utils/cn";
import { scrollToSectionId } from "../../utils/scroll";
import { IconButton } from "../atoms/IconButton";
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
    <header className="navbar">
      <div className="container nav-inner">
        <BrandLogo onClick={() => setDrawerOpen(false)} />

        <div className="nav-right">
          <nav aria-label="Navigasi Utama">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    className={cn("nav-link", isNavItemActive(item.id) && "active")}
                    onClick={() => handleLinkClick(item.id)}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-controls">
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
          <motion.div
            id="mobileDrawer"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={`/#${item.id}`}
                className={cn("nav-link", isNavItemActive(item.id) && "active")}
                onClick={() => handleLinkClick(item.id)}
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
