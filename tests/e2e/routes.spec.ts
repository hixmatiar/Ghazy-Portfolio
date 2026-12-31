import { expect, test } from "@playwright/test";
import { settleAnimations } from "./helpers";

const detailRoutes = [
  { path: "/skill/scientist", title: "Data Scientist" },
  { path: "/skill/analyst", title: "Data Analyst" },
  { path: "/skill/developer", title: "Front-end Developer" },
  { path: "/project/sabuk", title: "Sabuk" },
] as const;

const redirectRoutes = [
  "/skill/salah",
  "/project/salah",
  "/skill",
  "/project",
  "/halaman-tidak-ada",
  "/developer/website",
] as const;

test.describe("routes", () => {
  test("home opens directly and after reload", async ({ page }) => {
    await page.goto("/");
    await settleAnimations(page);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("body")).toContainText("Hello, I'm Ghazy");

    await page.reload();
    await settleAnimations(page);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("body")).toContainText("Hello, I'm Ghazy");
  });

  for (const { path, title } of detailRoutes) {
    test(`${path} opens directly and after reload`, async ({ page }) => {
      await page.goto(path);
      await settleAnimations(page);
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator("body")).toContainText(title);
      await expect(page.locator("body")).toContainText("Overview");

      await page.reload();
      await settleAnimations(page);
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator("body")).toContainText(title);
    });
  }

  for (const path of redirectRoutes) {
    test(`${path} redirects to home`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator("body")).toContainText("Hello, I'm Ghazy");
    });
  }

  test("clicking skill and project cards opens the matching detail page", async ({ page }) => {
    await page.goto("/");
    await settleAnimations(page);

    const skillCard = page.locator('a[href="/skill/scientist"]').first();
    await skillCard.click();
    await expect(page).toHaveURL(/\/skill\/scientist$/);
    await expect(page.locator("body")).toContainText("Data Scientist");

    await page.goto("/");
    await settleAnimations(page);

    const projectCard = page.locator(".swiper-slide-active a[href='/project/sabuk']").first();
    await projectCard.click();
    await expect(page).toHaveURL(/\/project\/sabuk$/);
    await expect(page.locator("body")).toContainText("Sabuk");
  });
});
