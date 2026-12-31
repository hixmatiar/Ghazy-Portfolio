import { expect, test } from "@playwright/test";
import profile from "../../src/data/profile.json";
import projects from "../../src/data/projects.json";
import skills from "../../src/data/skills.json";
import { settleAnimations } from "./helpers";

test.describe("interaction", () => {
  test("email button copies address and shows toast", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/");
    await settleAnimations(page);

    const emailButton = page.getByRole("button", { name: profile.email });
    await emailButton.scrollIntoViewIfNeeded();
    await emailButton.click();

    await expect(page.getByText(profile.labels.emailCopied).first()).toBeVisible();
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toBe(profile.email);
  });

  test("scroll-to-top button appears after 1000px and scrolls back to top", async ({ page }) => {
    await page.goto("/");
    await settleAnimations(page);

    const button = page.getByTestId("scroll-to-top");
    await expect(button).toHaveCount(0);

    await page.evaluate(() => {
      window.scrollTo({ top: 500, behavior: "instant" });
    });
    await expect(button).toHaveCount(0);

    await page.evaluate(() => {
      window.scrollTo({ top: 1001, behavior: "instant" });
    });
    await expect(button).toBeVisible();

    await button.click();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("footer copyright year is the current year", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("copyright-year")).toHaveText(String(new Date().getFullYear()));
  });

  test("creator tooltip shows the creator name on project page", async ({ page }) => {
    const creatorName = projects[0]?.creator?.name;
    expect(creatorName).toBeTruthy();

    await page.goto("/project/sabuk");
    await settleAnimations(page);

    await page.getByRole("button", { name: creatorName }).hover();
    await expect(page.getByRole("tooltip")).toContainText(creatorName ?? "");
  });

  test("scroll position resets on route changes", async ({ page }) => {
    await page.goto("/");
    await settleAnimations(page);

    const projectCard = page.locator(".swiper-slide-active a[href='/project/sabuk']").first();
    await projectCard.scrollIntoViewIfNeeded();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);

    await projectCard.click();
    await expect(page).toHaveURL(/\/project\/sabuk$/);
    await expect(page.locator("body")).toContainText("Overview");
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

    await page.evaluate(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
    });
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);

    await page.getByRole("link", { name: profile.labels.backHome }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });

  test("video elements render only when JSON contains video data", async ({ page }) => {
    const cases = [
      { route: "/", expected: 0 },
      ...skills.map((skill) => ({
        route: `/skill/${skill.slug}`,
        expected: skill.video ? 1 : 0,
      })),
      ...projects.map((project) => ({
        route: `/project/${project.slug}`,
        expected: project.video ? 1 : 0,
      })),
    ];

    for (const { route, expected } of cases) {
      await page.goto(route);
      await expect(page.locator("video")).toHaveCount(expected);

      if (expected > 0) {
        const videos = page.locator("video");
        for (let index = 0; index < expected; index += 1) {
          await expect(videos.nth(index).locator("source")).toHaveAttribute("src", /.+/);
        }
      }
    }
  });
});
