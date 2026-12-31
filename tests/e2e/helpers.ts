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

export async function waitForImages(page: Page): Promise<void> {
  await page.waitForFunction(() =>
    Array.from(document.images).every((image) => image.complete && image.naturalWidth > 0),
  );
}

export async function waitForDomQuiet(page: Page, quietMs = 500, timeoutMs = 8000): Promise<void> {
  await page.evaluate(
    ({ quietMs: quiet, timeoutMs: timeout }) =>
      new Promise<void>((resolve) => {
        let quietTimer = 0;
        let deadlineTimer = 0;
        const finish = () => {
          window.clearTimeout(quietTimer);
          window.clearTimeout(deadlineTimer);
          observer.disconnect();
          resolve();
        };
        const observer = new MutationObserver(() => {
          window.clearTimeout(quietTimer);
          quietTimer = window.setTimeout(finish, quiet);
        });

        observer.observe(document.documentElement, {
          subtree: true,
          childList: true,
          attributes: true,
          characterData: true,
        });
        quietTimer = window.setTimeout(finish, quiet);
        deadlineTimer = window.setTimeout(finish, timeout);
      }),
    { quietMs, timeoutMs },
  );
}

export async function waitForBlurText(page: Page): Promise<void> {
  await page.waitForFunction(() => {
    const spans = Array.from(document.querySelectorAll<HTMLElement>(".blur-text span.inline-block"));

    return spans.every((span) => {
      const style = getComputedStyle(span);
      return (
        style.opacity === "1" &&
        style.filter === "blur(0px)" &&
        style.transform === "matrix(1, 0, 0, 1, 0, 0)"
      );
    });
  });
}

export async function normalizeAnimatedText(page: Page): Promise<void> {
  await page.evaluate(() => {
    const spans = document.querySelectorAll<HTMLElement>(".blur-text span.inline-block");

    // ponytail: GSAP leaves blur(0px)+will-change compositor layers that rasterize
    // differently between parallel pages; identity filter + auto will-change stabilizes shots.
    for (const span of spans) {
      span.style.willChange = "auto";
      span.style.filter = "none";
    }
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
  await page.locator("main").first().waitFor({ state: "visible" });
  await waitForFonts(page);
  await waitForImages(page);
  await stopCarousels(page);
  await page.evaluate(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
  });
  await waitForDomQuiet(page);
  await page.evaluate(async () => {
    const blurText = document.querySelector(".blur-text");
    if (!blurText) return;
    blurText.scrollIntoView({ block: "center", behavior: "instant" });
    await new Promise((resolve) => setTimeout(resolve, 100));
  });
  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await waitForDomQuiet(page);
  await waitForBlurText(page);
  await normalizeAnimatedText(page);
}
