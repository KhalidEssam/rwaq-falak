import { expect, test } from "@playwright/test";

const EXPECTED_TOOLS = [
  "Next.js",
  "React",
  "TypeScript",
  "React Native",
  "Expo",
  "PostgreSQL",
  "Tailwind CSS",
  "MapLibre",
  "Sentry",
];

test.describe("technology slider", () => {
  test("renders all nine tools in exact order and matches responsive visible counts", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const names = await page
      .locator('[data-slider-track] > li .tech-name')
      .allTextContents();
    expect(names).toEqual(EXPECTED_TOOLS);

    const metrics = await page.evaluate(() => {
      const list = document.querySelector<HTMLElement>("[data-slider-track]");
      if (!list) return null;
      const visible = Number.parseInt(
        getComputedStyle(list).getPropertyValue("--slider-visible"),
        10
      );
      return {
        visible,
        scrollbarWidth: window.innerWidth - document.documentElement.clientWidth,
        trackWidth: list.clientWidth,
      };
    });

    expect(metrics).not.toBeNull();
    if (testInfo.project.name === "desktop") {
      expect(metrics!.visible).toBe(6);
    } else if (testInfo.project.name === "mobile") {
      expect(metrics!.visible).toBe(2);
    } else if (testInfo.project.name === "mobile-classic-scrollbar") {
      expect(metrics!.scrollbarWidth).toBeGreaterThan(0);
      expect(metrics!.visible).toBe(2);
    }
  });

  test("tool names never clip or overflow their slots across all required widths", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop",
      "Cross-viewport sweep runs once under desktop project"
    );

    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(80);

      const measurements = await page.evaluate(() => {
        const items = Array.from(
          document.querySelectorAll<HTMLLIElement>("[data-slider-track] > li")
        );
        return items.map((li) => {
          const span = li.querySelector<HTMLElement>(".tech-name");
          return {
            name: span?.textContent ?? "",
            liWidth: li.getBoundingClientRect().width,
            textWidth: span ? span.getBoundingClientRect().width : 0,
          };
        });
      });

      for (const item of measurements) {
        expect(
          item.textWidth,
          `${item.name} at ${width}px (${item.textWidth} > ${item.liWidth - 12})`
        ).toBeLessThanOrEqual(item.liWidth - 12);
      }
    }
  });

  test("buttons, keyboard navigation, wraparound, rapid clicks, reversal, resize, native scroll, reduced motion, and live-region announcements stay synchronized", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop",
      "Full slider state-machine suite runs under desktop project"
    );

    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const list = page.locator("[data-slider-track]");
    const prevBtn = page.locator('button[aria-label="Previous tools"]');
    const nextBtn = page.locator('button[aria-label="Next tools"]');
    const liveRegion = page.locator('[aria-live="polite"]');

    const slot = await list.evaluate((el) => el.clientWidth / 6);

    // Next 3 times -> index 3 (3 * slot)
    for (let step = 1; step <= 3; step++) {
      await nextBtn.click();
      await page.waitForTimeout(360);
      const scrollLeft = await list.evaluate((el) => el.scrollLeft);
      expect(Math.abs(scrollLeft - Math.round(step * slot))).toBeLessThanOrEqual(
        2
      );
    }

    // Wrap forward: 3 -> 0
    await nextBtn.click();
    await page.waitForTimeout(360);
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(liveRegion).toHaveText(
      "Showing tools 1 to 6 of 9: Next.js through PostgreSQL"
    );

    // Wrap backward: 0 -> 3
    await prevBtn.click();
    await page.waitForTimeout(360);
    expect(
      Math.abs(
        (await list.evaluate((el) => el.scrollLeft)) - Math.round(3 * slot)
      )
    ).toBeLessThanOrEqual(2);
    await expect(liveRegion).toHaveText(
      "Showing tools 4 to 9 of 9: React Native through Sentry"
    );

    // Keyboard Enter & Space on buttons
    await nextBtn.focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(360);
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);

    await nextBtn.focus();
    await page.keyboard.press("Space");
    await page.waitForTimeout(360);
    expect(
      Math.abs((await list.evaluate((el) => el.scrollLeft)) - Math.round(slot))
    ).toBeLessThanOrEqual(2);

    // ArrowLeft & ArrowRight on focused list
    await list.focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(360);
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);

    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(360);
    expect(
      Math.abs((await list.evaluate((el) => el.scrollLeft)) - Math.round(slot))
    ).toBeLessThanOrEqual(2);

    // Reset to 0 cleanly
    await prevBtn.click();
    await page.waitForTimeout(360);

    // Single live-region mutation per action
    await page.evaluate(() => {
      const region = document.querySelector('[aria-live="polite"]')!;
      (window as unknown as { __liveMutations: number }).__liveMutations = 0;
      const obs = new MutationObserver(() => {
        (window as unknown as { __liveMutations: number }).__liveMutations += 1;
      });
      obs.observe(region, {
        childList: true,
        characterData: true,
        subtree: true,
      });
      (
        window as unknown as { __liveObserver: MutationObserver }
      ).__liveObserver = obs;
    });

    await nextBtn.click();
    await page.waitForTimeout(420);
    const singleMutationCount = await page.evaluate(() => {
      (
        window as unknown as { __liveObserver: MutationObserver }
      ).__liveObserver.disconnect();
      return (window as unknown as { __liveMutations: number }).__liveMutations;
    });
    expect(singleMutationCount).toBe(1);

    // Reset to 0
    await prevBtn.click();
    await page.waitForTimeout(360);

    // Rapid 5 clicks: 0 -> 1 -> 2 -> 3 -> 0 -> 1
    for (let i = 0; i < 5; i++) {
      await nextBtn.click({ delay: 10 });
    }
    await page.waitForTimeout(420);
    expect(
      Math.abs((await list.evaluate((el) => el.scrollLeft)) - Math.round(slot))
    ).toBeLessThanOrEqual(2);
    await expect(liveRegion).toHaveText(
      "Showing tools 2 to 7 of 9: React through Tailwind CSS"
    );

    // Scroll snap restored cleanly
    expect(
      await list.evaluate((el) => (el as HTMLElement).style.scrollSnapType)
    ).toBe("");

    // Reset to 0 and test direction reversal during animation
    await prevBtn.click();
    await page.waitForTimeout(360);
    await nextBtn.click();
    await page.waitForTimeout(60);
    await prevBtn.click();
    await page.waitForTimeout(360);
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);

    // Native scroll path + mouse wheel
    await list.evaluate((el, s) => {
      el.scrollTo({ left: Math.round(2 * s), behavior: "instant" });
    }, slot);
    await page.waitForTimeout(260);
    await expect(liveRegion).toHaveText(
      "Showing tools 3 to 8 of 9: TypeScript through MapLibre"
    );

    await list.hover();
    await page.mouse.wheel(Math.round(slot), 0);
    await page.waitForTimeout(300);
    await expect(liveRegion).toHaveText(
      "Showing tools 4 to 9 of 9: React Native through Sentry"
    );

    // Reduced motion moves immediately
    await page.emulateMedia({ reducedMotion: "reduce" });
    await nextBtn.click(); // wraps 3 -> 0 immediately
    await page.waitForTimeout(40);
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(liveRegion).toHaveText(
      "Showing tools 1 to 6 of 9: Next.js through PostgreSQL"
    );

    // Resize mid-animation from 1440 to 390
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await nextBtn.click();
    await page.waitForTimeout(60);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(200);

    const afterResize = await list.evaluate((el) => {
      const visible = Number.parseInt(
        getComputedStyle(el).getPropertyValue("--slider-visible"),
        10
      );
      const slotWidth = el.clientWidth / visible;
      return {
        visible,
        scrollLeft: el.scrollLeft,
        slotWidth,
      };
    });

    expect(afterResize.visible).toBe(2);
    expect(
      Math.abs(afterResize.scrollLeft - Math.round(afterResize.slotWidth))
    ).toBeLessThanOrEqual(2);

    // Clicking next after resize advances exactly one mobile slot
    await nextBtn.click();
    await page.waitForTimeout(360);
    const afterNext = await list.evaluate((el) => el.scrollLeft);
    expect(
      Math.abs(afterNext - Math.round(2 * afterResize.slotWidth))
    ).toBeLessThanOrEqual(2);
  });

  test("all nine tools remain visible and usable with JavaScript disabled", async ({
    browser,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop",
      "No-JS check runs once under desktop project"
    );

    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.locator("[data-slider-control]")).toHaveCount(2);
    for (const control of await page.locator("[data-slider-control]").all()) {
      await expect(control).toBeHidden();
    }

    const items = await page
      .locator("[data-slider-track] > li .tech-name")
      .all();
    expect(items).toHaveLength(9);
    for (const item of items) {
      await expect(item).toBeVisible();
    }

    await context.close();
  });
});
