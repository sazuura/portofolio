import { useEffect, useState, type ReactNode } from "react";
import { storageService } from "../services/storageService";
import type { ThemeMode } from "../types/portfolio";
import { ThemeContext } from "./themeContextValue";

const THEME_STORAGE_KEY = "salma_portfolio_theme";

function resolveInitialTheme(): ThemeMode {
  const stored = storageService.getItem(THEME_STORAGE_KEY);
  return stored === "dark" ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(resolveInitialTheme);

  useEffect(() => {
    const normalized: ThemeMode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);
    storageService.setItem(THEME_STORAGE_KEY, normalized);
  }, [theme]);

  const setTheme = (nextTheme: ThemeMode) => {
    setThemeState(nextTheme === "dark" ? "dark" : "light");
  };

  const toggleTheme = () => {
    setThemeState((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
