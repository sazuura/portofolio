import { useEffect, useState } from "react";

export function useActiveSection(sectionIds: string[], enabled = true): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (!enabled || !("IntersectionObserver" in window)) {
      return;
    }

    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActiveId(id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled, sectionIds]);

  return enabled ? activeId : "";
}
