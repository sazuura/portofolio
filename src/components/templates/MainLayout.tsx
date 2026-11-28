import { useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { scrollToSectionId } from "../../utils/scroll";
import { AmbientBackground } from "../organisms/AmbientBackground";
import { Footer } from "../organisms/Footer";
import { Navbar } from "../organisms/Navbar";

export interface MainLayoutProps {
  titleKey: string;
  children: ReactNode;
}

export function MainLayout({ titleKey, children }: MainLayoutProps) {
  useDocumentTitle(titleKey);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      window.setTimeout(() => scrollToSectionId(targetId), 50);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);

  return (
    <>
      <AmbientBackground />
      <Navbar />
      <main className="relative z-[1]">{children}</main>
      <Footer />
    </>
  );
}
