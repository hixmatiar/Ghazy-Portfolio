import type { Page } from "@playwright/test";

interface SwiperAutoplay {
  stop: () => void;
  pause?: () => void;
}

interface SwiperInstance {
  autoplay?: SwiperAutoplay;
}

type SwiperContainer = HTMLElement & { swiper?: SwiperInstance };

export async function waitForFonts(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

export async function stopCarousels(page: Page): Promise<void> {
  await page.evaluate(() => {
    const containers = Array.from(document.querySelectorAll<HTMLElement>(".swiper"));

    for (const container of containers) {
      const swiper = (container as SwiperContainer).swiper;

      if (!swiper?.autoplay) continue;

      swiper.autoplay.stop();
      swiper.autoplay.pause?.();
    }
  });
}

/**
 * Waits for fonts, disables Swiper autoplay, scrolls through the page to trigger
 * reveal animations, then returns to the top and lets animations settle.
 */
export async function settleAnimations(page: Page): Promise<void> {
  await waitForFonts(page);
  await stopCarousels(page);
  await page.evaluate(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
  });
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.waitForTimeout(1200);
}
