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

    await expect(page.locator("#experience .exp-card")).toHaveCount(2);
    await expect(page.locator("#works .folder-card")).toHaveCount(4);
  });

  test("persists ID/EN and Light/Dark preferences across reloads and category routes", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("button", { name: "EN", exact: true }).click();
    await page.locator("#themeToggle").click();

    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByText("Informatics Engineering · 2022–2026 · GPA 3.45/4.00")).toBeVisible();

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.locator('.folder-card[href="/karya/web-uiux"]').click();
    await expect(page).toHaveURL(/\/karya\/web-uiux$/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("link", { name: /Back/ })).toBeVisible();
  });

  test("navigates all 4 folder routes and returns home cleanly", async ({ page }) => {
    const routes = [
      { path: "/karya/web-uiux", heading: "Web & UI/UX" },
      { path: "/karya/game-design", heading: "Game Design" },
      { path: "/karya/video-motion", heading: "Video & Motion" },
      { path: "/karya/desain-foto", heading: "Desain & Foto" }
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
    await page.goto("/");

    await page.fill("#senderName", "Salma Test");
    await page.fill("#senderEmail", "salma@example.com");
    await page.fill("#senderMessage", "Halo, ingin kolaborasi proyek.");
    await page.locator('#contactForm button[type="submit"]').click();

    await expect(page.locator("#toast")).toContainText("Terima kasih");
    await expect(page.locator("#senderName")).toHaveValue("");
    await expect(page.locator("#senderEmail")).toHaveValue("");
    await expect(page.locator("#senderMessage")).toHaveValue("");
  });
});
