import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { LanguageProvider } from "./LanguageContext";
import { ThemeProvider } from "./ThemeContext";
import { useLanguage } from "../hooks/useLanguage";
import { useTheme } from "../hooks/useTheme";

function Probe() {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();

  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="lang">{lang}</span>
      <span data-testid="edu">{t("profile.edu")}</span>
      <button type="button" onClick={toggleTheme}>
        toggle-theme
      </button>
      <button type="button" onClick={() => setLang("en")}>
        to-en
      </button>
    </div>
  );
}

describe("ThemeProvider & LanguageProvider", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("persists theme and language preferences to localStorage and updates document attributes", async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <LanguageProvider>
          <Probe />
        </LanguageProvider>
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("lang")).toHaveTextContent("id");
    expect(screen.getByTestId("edu")).toHaveTextContent("Teknik Informatika · 2022–2026 · IPK 3,45/4,00");

    await user.click(screen.getByRole("button", { name: "toggle-theme" }));
    await user.click(screen.getByRole("button", { name: "to-en" }));

    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(screen.getByTestId("lang")).toHaveTextContent("en");
    expect(screen.getByTestId("edu")).toHaveTextContent("Informatics Engineering · 2022–2026 · GPA 3.45/4.00");
    expect(window.localStorage.getItem("salma_portfolio_theme")).toBe("dark");
    expect(window.localStorage.getItem("salma_portfolio_lang")).toBe("en");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(document.documentElement.getAttribute("lang")).toBe("en");
  });
});
