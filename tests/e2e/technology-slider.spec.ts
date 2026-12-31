import { expect, test } from "@playwright/test";

const EXPECTED_TOOLS = [
  "Next.js",
  "React",
  "TypeScript",
  "NestJS",
  "Node.js",
  "Tailwind CSS",
  "React Native",
  "Expo",
  "PostgreSQL",
  "Redis",
  "Neon",
  "MapLibre",
  "Three.js",
  "WebGL",
  "Zod",
  "Resend",
  "Playwright",
  "Sentry",
];

test.describe("technology slider", () => {
  test("renders all tools in exact order and matches responsive visible counts", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const names = await page
      .locator("[data-slider-track=tool] > li:not([aria-hidden]) .tech-name")
      .allTextContents();
    expect(names).toEqual(EXPECTED_TOOLS);

    const metrics = await page.evaluate(() => {
      const list = document.querySelector<HTMLElement>("[data-slider-track=tool]");
      if (!list) return null;
      const visible = Number.parseInt(
        getComputedStyle(list).getPropertyValue("--slider-visible"),
        10,
      );
      return {
        visible,
        scrollbarWidth:
          window.innerWidth - document.documentElement.clientWidth,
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

  test("scrolls continuously with faded edges, pauses on demand and honours reduced motion", async ({
    page,
    isMobile,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const track = page.locator("[data-slider-track=tool]");
    // The track is already moving on fast loads. Target its stationary viewport.
    await track.locator("..").scrollIntoViewIfNeeded();
    const position = () =>
      track.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    const pause = page.getByRole("button", {
      name: "Pause automatic scrolling",
    });
    const resume = page.getByRole("button", {
      name: "Resume automatic scrolling",
    });
    await expect(pause).toBeVisible();
    await expect(track.getByRole("listitem")).toHaveCount(
      EXPECTED_TOOLS.length,
    );
    expect(
      await track.evaluate(
        (el) => getComputedStyle(el.parentElement!).maskImage,
      ),
    ).toContain("linear-gradient");
    const start = await position();
    await expect.poll(position).toBeLessThan(start - 6);
    const slider = page.getByRole("region", { name: "Our tech stack" });
    await expect(slider.locator('[aria-live="polite"]')).toBeEmpty();
    if (process.env.CAPTURE_TECH) {
      await page
        .getByRole("region", { name: "Our tech stack" })
        .screenshot({ path: test.info().outputPath("stack.png") });
    }
    if (!isMobile) {
      await track.locator("..").hover();
      await expect
        .poll(() => track.evaluate((el) => el.getAnimations()[0]?.playState))
        .toBe("paused");
      await page.mouse.move(0, 0);
      await expect.poll(position).toBeLessThan(start - 14);
    }
    await pause.click();
    await expect(resume).toBeVisible();
    await expect(track).toHaveCSS("transform", "none");
    await resume.click();
    await expect.poll(position).toBeLessThan(-4);
    // Pause inside the overlap between the last and first sets of tools.
    await track.evaluate((el) => {
      const animation = el.getAnimations()[0]!;
      animation.currentTime =
        (Number(animation.effect!.getTiming().duration) * 17) / 18;
    });
    await pause.click();
    await expect
      .poll(() =>
        track.evaluate((el) => {
          const left = el.getBoundingClientRect().left;
          return Array.from(el.children).find(
            (item) => Math.abs(item.getBoundingClientRect().left - left) < 2,
          )?.textContent;
        }),
      )
      .toBe("Sentry");
    await resume.click();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(pause).toHaveCount(0);
    await expect(track).toHaveCSS("transform", "none");
    await expect(track.locator("li")).toHaveCount(EXPECTED_TOOLS.length);
  });

  test("tool names never clip or overflow their slots across all required widths", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop",
      "Cross-viewport sweep runs once under desktop project",
    );

    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    for (const width of [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(80);

      const measurements = await page.evaluate(() => {
        const items = Array.from(
          document.querySelectorAll<HTMLLIElement>(
            "[data-slider-track=tool] > li:not([aria-hidden])",
          ),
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
          `${item.name} at ${width}px (${item.textWidth} > ${item.liWidth - 12})`,
        ).toBeLessThanOrEqual(item.liWidth - 12);
      }
    }
  });

  test("buttons, keyboard navigation, wraparound, rapid clicks, reversal, resize, native scroll, reduced motion, and live-region announcements stay synchronized", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop",
      "Full slider state-machine suite runs under desktop project",
    );

    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const list = page.locator("[data-slider-track=tool]");
    const prevBtn = page.locator('button[aria-label="Previous tools"]');
    const nextBtn = page.locator('button[aria-label="Next tools"]');
    const liveRegion = page
      .getByRole("region", { name: "Our tech stack" })
      .locator('[aria-live="polite"]');

    const slot = await list.evaluate((el) => el.clientWidth / 6);

    const last = EXPECTED_TOOLS.length - 6;
    for (let step = 1; step <= last; step++) {
      await nextBtn.click();
      await page.waitForTimeout(360);
      const scrollLeft = await list.evaluate((el) => el.scrollLeft);
      expect(
        Math.abs(scrollLeft - Math.round(step * slot)),
      ).toBeLessThanOrEqual(2);
    }

    // Wrap forward from the last group
    await nextBtn.click();
    await page.waitForTimeout(360);
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(liveRegion).toHaveText(
      "Showing tools 1 to 6 of 18: Next.js through Tailwind CSS",
    );

    // Wrap backward from the start
    await prevBtn.click();
    await page.waitForTimeout(360);
    expect(
      Math.abs(
        (await list.evaluate((el) => el.scrollLeft)) - Math.round(last * slot),
      ),
    ).toBeLessThanOrEqual(2);
    await expect(liveRegion).toHaveText(
      "Showing tools 13 to 18 of 18: Three.js through Sentry",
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
      Math.abs((await list.evaluate((el) => el.scrollLeft)) - Math.round(slot)),
    ).toBeLessThanOrEqual(2);

    // ArrowLeft & ArrowRight on focused list
    await list.focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(360);
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);

    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(360);
    expect(
      Math.abs((await list.evaluate((el) => el.scrollLeft)) - Math.round(slot)),
    ).toBeLessThanOrEqual(2);

    // Reset to 0 cleanly
    await prevBtn.click();
    await page.waitForTimeout(360);

    // Single live-region mutation per action
    await liveRegion.evaluate((region) => {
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

    // Rapid clicks through a full cycle, plus one
    for (let i = 0; i < last + 2; i++) {
      await nextBtn.click({ delay: 10 });
    }
    await page.waitForTimeout(420);
    expect(
      Math.abs((await list.evaluate((el) => el.scrollLeft)) - Math.round(slot)),
    ).toBeLessThanOrEqual(2);
    await expect(liveRegion).toHaveText(
      "Showing tools 2 to 7 of 18: React through React Native",
    );

    // Scroll snap restored cleanly
    expect(
      await list.evaluate((el) => (el as HTMLElement).style.scrollSnapType),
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
      "Showing tools 3 to 8 of 18: TypeScript through Expo",
    );

    await list.hover();
    await page.mouse.wheel(Math.round(slot), 0);
    await page.waitForTimeout(300);
    await expect(liveRegion).toHaveText(
      "Showing tools 4 to 9 of 18: NestJS through PostgreSQL",
    );

    // Reduced motion moves immediately
    await page.emulateMedia({ reducedMotion: "reduce" });
    await nextBtn.click();
    await expect(liveRegion).toHaveText(
      "Showing tools 5 to 10 of 18: Node.js through Redis",
    );
    for (let i = 4; i <= last; i++) await nextBtn.click();
    expect(await list.evaluate((el) => el.scrollLeft)).toBe(0);
    await expect(liveRegion).toHaveText(
      "Showing tools 1 to 6 of 18: Next.js through Tailwind CSS",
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
        10,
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
      Math.abs(afterResize.scrollLeft - Math.round(afterResize.slotWidth)),
    ).toBeLessThanOrEqual(2);

    // Clicking next after resize advances exactly one mobile slot
    await nextBtn.click();
    await page.waitForTimeout(360);
    const afterNext = await list.evaluate((el) => el.scrollLeft);
    expect(
      Math.abs(afterNext - Math.round(2 * afterResize.slotWidth)),
    ).toBeLessThanOrEqual(2);
  });

  test("all tools remain visible and usable with JavaScript disabled", async ({
    browser,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop",
      "No-JS check runs once under desktop project",
    );

    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.locator("[data-slider-control=tool]")).toHaveCount(2);
    for (const control of await page.locator("[data-slider-control=tool]").all()) {
      await expect(control).toBeHidden();
    }

    const items = await page
      .locator("[data-slider-track=tool] > li:not([aria-hidden]) .tech-name")
      .all();
    expect(items).toHaveLength(EXPECTED_TOOLS.length);
    for (const item of items) {
      await expect(item).toBeVisible();
    }

    await context.close();
  });
});
