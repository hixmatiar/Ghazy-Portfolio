import { expect, test } from "@playwright/test";
import { settleAnimations } from "./helpers";

interface VisualRoute {
  name: string;
  path: string;
}

const routes: readonly VisualRoute[] = [
  { name: "home", path: "/" },
  { name: "scientist", path: "/skill/scientist" },
  { name: "analyst", path: "/skill/analyst" },
  { name: "developer", path: "/skill/developer" },
  { name: "sabuk", path: "/project/sabuk" },
];

const viewports = [
  { width: 375, height: 812 },
  { width: 768, height: 1024 },
  { width: 1280, height: 800 },
  { width: 1536, height: 864 },
] as const;

const schemes = ["light", "dark"] as const;

test.describe("visual regression", () => {
  for (const viewport of viewports) {
    for (const scheme of schemes) {
      test.describe(`${viewport.width}px ${scheme}`, () => {
        test.use({
          viewport: { width: viewport.width, height: viewport.height },
          colorScheme: scheme,
        });

        for (const route of routes) {
          test(`${route.name} matches baseline`, async ({ page }) => {
            await page.goto(route.path);
            await settleAnimations(page);

            await expect(page).toHaveScreenshot(
              `${route.name}-${viewport.width}-${scheme}.png`,
              {
                fullPage: true,
                mask: [page.getByTestId("copyright-year")],
                animations: "disabled",
                caret: "hide",
              },
            );
          });
        }
      });
    }
  }
});
