import { expect, test } from "@playwright/test";

test.describe("Portofolio Salma E2E Flow", () => {
  test("home page renders exact profile, skills, interest order, experiences, and 4 folders", async ({
    page
  }) => {
    await page.goto("/");

    await expect(page.getByText("Teknik Informatika · 2022–2026 · IPK 3,45/4,00")).toBeVisible();

    const firstInterest = page.locator("#interest .interest-chip").first();
    await expect(firstInterest).toHaveText("Video Editing");

    const skillNames = await page.locator(".marquee-group").first().locator(".skill-app-name").allTextContents();
    expect(skillNames).toHaveLength(10);
    expect(skillNames).not.toContain("Premiere Pro");
    expect(skillNames).not.toContain("Photoshop");

    await expect(page.locator("#experience .exp-card")).toHaveCount(3);
    await page.locator("#experience .exp-card").first().click();
    await expect(page.locator("#experienceModal")).toBeVisible();
    await expect(page.locator("#experienceModal")).toContainText("Sparkle Entertainment");
    await expect(page.locator("#experienceModal")).toContainText("Uni Emirat Arab");
    await page.keyboard.press("Escape");
    await expect(page.locator("#experienceModal")).toHaveCount(0);

    await expect(page.locator("#works .folder-card")).toHaveCount(4);
  });

  test("persists ID/EN and Light/Dark preferences across reloads and category routes", async ({ page }) => {
    await page.goto("/");

    await page.locator("#works").scrollIntoViewIfNeeded();
    const initialScrollY = await page.evaluate(() => window.scrollY);
    expect(initialScrollY).toBeGreaterThan(300);

    await page.getByRole("button", { name: "EN", exact: true }).click();

    await expect(page.locator('[data-lang-skeleton="true"]')).toHaveCount(0);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('[data-lang-refresh-overlay="true"]')).toHaveCount(0);
    await expect(page.getByText("Informatics Engineering · 2022–2026 · GPA 3.45/4.00")).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
    const afterLangScrollY = await page.evaluate(() => window.scrollY);
    expect(afterLangScrollY).toBeGreaterThan(300);

    await page.locator("#themeToggle").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await expect(page.locator('link[href*="fontshare.com"]')).toHaveCount(0);
    await expect(page.locator('link[href*="Manrope"][href*="Montserrat"][href*="Poppins"]')).toHaveCount(1);

    const computedFonts = await page.evaluate(() => ({
      h1: getComputedStyle(document.querySelector("h1")!).fontFamily,
      h2: getComputedStyle(document.querySelector("#profile h2")!).fontFamily,
      body: getComputedStyle(document.body).fontFamily
    }));
    expect(computedFonts.h1).toContain("Montserrat");
    expect(computedFonts.h2).toContain("Poppins");
    expect(computedFonts.body).toContain("Manrope");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.locator('.folder-card[href="/karya/web-dev"]').click();
    await expect(page).toHaveURL(/\/karya\/web-dev$/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("link", { name: /Back/ })).toBeVisible();

    await page.getByRole("button", { name: "ID", exact: true }).click();
    await expect(page).toHaveURL(/\/karya\/web-dev$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "id");
    await expect(page.getByRole("link", { name: /Kembali/ })).toBeVisible();
  });

  test("navigates all 4 folder routes and returns home cleanly", async ({ page }) => {
    const routes = [
      { path: "/karya/web-dev", heading: "Web Development" },
      { path: "/karya/uiux-design", heading: "UI/UX Design" },
      { path: "/karya/game-design", heading: "Game Design" },
      { path: "/karya/video-motion", heading: "Video, Motion & Desain" }
    ];

    for (const item of routes) {
      await page.goto("/");
      await page.locator(`.folder-card[href="${item.path}"]`).click();
      await expect(page).toHaveURL(new RegExp(`${item.path}$`));
      await expect(page.locator("h1.page-title")).toHaveText(item.heading);
      await page.locator(".back-pill").click();
      await expect(page).toHaveURL(/\/#works$/);
    }
  });

  test("video portfolio filters 4 categories and plays/stops YouTube embed in modal", async ({ page }) => {
    await page.goto("/karya/video-motion");

    await expect(page.locator("[data-video-section]")).toHaveCount(4);

    await page.getByRole("button", { name: "Music Video", exact: true }).click();
    await expect(page.locator("[data-video-section]")).toHaveCount(1);
    await expect(page.locator('[data-video-section="music-video"]')).toBeVisible();

    await page.locator('[data-video-section="music-video"] [data-video-card]').first().click();

    const iframe = page.locator("#videoModal iframe");
    await expect(iframe).toBeVisible();
    await expect(iframe).toHaveAttribute("src", /5gMwPD_Ih_4/);

    await page.keyboard.press("Escape");
    await expect(page.locator("#videoModal")).toHaveCount(0);
  });

  test("submits contact form, displays toast, and resets inputs", async ({ page }) => {
    let submittedBody = "";
    await page.route("https://formsubmit.co/ajax/salma250803@gmail.com", async (route) => {
      submittedBody = route.request().postData() ?? "";
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ success: "true" })
      });
    });

    await page.goto("/");

    await page.fill("#senderName", "Salma Test");
    await page.fill("#senderEmail", "salma@example.com");
    await page.fill("#senderMessage", "Halo, ingin kolaborasi proyek.");
    await page.locator('#contactForm button[type="submit"]').click();

    await expect(page.locator("#toast")).toContainText("Terima kasih");
    expect(submittedBody).toContain("Salma Test");
    expect(submittedBody).toContain("salma@example.com");
    expect(submittedBody).toContain("Halo, ingin kolaborasi proyek.");
    await expect(page.locator("#senderName")).toHaveValue("");
    await expect(page.locator("#senderEmail")).toHaveValue("");
    await expect(page.locator("#senderMessage")).toHaveValue("");
  });
});

test.describe("Mode gelap perangkat tidak merusak tema terang website", () => {
  test.use({ colorScheme: "dark" });

  test("logo SA dan tombol bahasa aktif tetap terbaca saat perangkat mode gelap", async ({ page }) => {
    await page.addInitScript(() => window.localStorage.setItem("salma_portfolio_theme", "light"));
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    const colors = await page.evaluate(() => {
      const logo = document.querySelector('header a[aria-label="Salma Az Zahra Portofolio Home"] span') as HTMLElement;
      const activeLang = document.querySelector('header button[aria-pressed="true"]') as HTMLElement;
      const read = (el: HTMLElement) => ({
        text: getComputedStyle(el).color,
        bg: getComputedStyle(el).backgroundColor
      });
      return { logo: read(logo), lang: read(activeLang) };
    });

    expect(colors.logo.text).not.toBe(colors.logo.bg);
    expect(colors.lang.text).not.toBe(colors.lang.bg);
    expect(colors.logo.text).toBe("rgb(250, 249, 246)");
    expect(colors.lang.text).toBe("rgb(250, 249, 246)");
  });
});
