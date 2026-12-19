import { expect, test } from "@playwright/test";

const VIEWPORT_WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
const ROUTES = ["/", "/products", "/portfolio", "/company", "/this-page-does-not-exist"];

test.describe("responsive geometry and targets", () => {
  test("zero horizontal overflow, unclipped headings, non-colliding header, and >=44px targets across all widths", async ({
    page,
  }, testInfo) => {
    test.skip(
      testInfo.project.name !== "desktop",
      "Multi-viewport matrix runs under desktop project"
    );

    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      for (const width of VIEWPORT_WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(50);

        const audit = await page.evaluate(() => {
          const prevOverflowX = document.body.style.overflowX;
          document.body.style.overflowX = "visible";

          const overflow =
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth;

          document.body.style.overflowX = prevOverflowX;

          const h1 = document.querySelector("h1");
          const h1Clipped = h1
            ? h1.scrollWidth > h1.clientWidth + 1
            : false;

          // Header slot collision check at >=768
          let headerCollision = false;
          if (window.innerWidth >= 768) {
            const logo = document
              .querySelector('header a[aria-label="Rwaq Falak — Home"]')
              ?.getBoundingClientRect();
            const nav = document
              .querySelector('header nav[aria-label="Primary"]')
              ?.getBoundingClientRect();
            if (logo && nav && logo.width > 0 && nav.width > 0) {
              if (logo.right > nav.left - 4) {
                headerCollision = true;
              }
            }
          }

          // Interactive target height >= 44px for buttons, menu trigger, slider controls
          const undersizedTargets: string[] = [];
          const controls = document.querySelectorAll<HTMLElement>(
            "header button, [data-slider-control], main a.rounded-full, main button.rounded-full"
          );
          for (const el of controls) {
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;
            if (rect.height < 43.5) {
              undersizedTargets.push(
                `${el.textContent?.trim() || el.getAttribute("aria-label")}: ${rect.height}`
              );
            }
          }

          return {
            overflow,
            h1Clipped,
            headerCollision,
            undersizedTargets,
          };
        });

        expect(
          audit.overflow,
          `Horizontal overflow on ${route} at ${width}px`
        ).toBe(false);
        expect(
          audit.h1Clipped,
          `Clipped H1 on ${route} at ${width}px`
        ).toBe(false);
        expect(
          audit.headerCollision,
          `Header collision on ${route} at ${width}px`
        ).toBe(false);
        expect(
          audit.undersizedTargets,
          `Undersized interactive targets on ${route} at ${width}px`
        ).toEqual([]);
      }
    }
  });
});
