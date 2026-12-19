import fs from "node:fs";
import path from "node:path";
import { test, type Locator, type Page } from "@playwright/test";

const OUT_DIR = path.resolve(
  process.cwd(),
  "docs/handoffs/screenshots/phase-02"
);

async function preparePage(page: Page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => document.fonts.ready);
}

async function clipLocator(page: Page, locator: Locator, fileName: string) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(50);
  const box = await locator.boundingBox();
  if (!box) {
    throw new Error(`Missing bounding box for ${fileName}`);
  }
  await page.screenshot({
    path: path.join(OUT_DIR, fileName),
    fullPage: true,
    clip: {
      x: Math.max(0, Math.floor(box.x)),
      y: Math.max(0, Math.floor(box.y)),
      width: Math.ceil(box.width),
      height: Math.ceil(box.height),
    },
  });
}

test.describe("Phase 02 screenshots", () => {
  test("capture all required desktop, tablet, mobile, section, and accessibility screenshots", async ({
    page,
  }) => {
    fs.mkdirSync(OUT_DIR, { recursive: true });

    // --- HOMEPAGE DESKTOP (1440x900) ---
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });
    await preparePage(page);

    await page.screenshot({
      path: path.join(OUT_DIR, "home-desktop-1440.png"),
      fullPage: true,
    });
    await page.screenshot({
      path: path.join(OUT_DIR, "hero-desktop-1440.png"),
      fullPage: false,
    });

    const sliderRegion = page.locator('[role="region"][aria-labelledby]');
    await clipLocator(page, sliderRegion, "technology-slider-initial.png");

    // Advance slider once for advanced shot
    await page.locator('button[aria-label="Next tools"]').click();
    await page.waitForTimeout(100);
    await clipLocator(page, sliderRegion, "technology-slider-advanced.png");

    await clipLocator(
      page,
      page.locator("#products"),
      "product-showcase.png"
    );
    await clipLocator(page, page.locator("#company"), "operating-model.png");
    await clipLocator(
      page,
      page.locator("#cloud-partners"),
      "cloud-partners-desktop.png"
    );
    await clipLocator(page, page.locator("#site-footer"), "footer-desktop.png");

    // Desktop keyboard focus on primary nav link
    await page.goto("/", { waitUntil: "networkidle" });
    await preparePage(page);
    await page.locator('header nav[aria-label="Primary"] a[href="/products"]').focus();
    await page.screenshot({
      path: path.join(OUT_DIR, "desktop-keyboard-focus.png"),
      fullPage: false,
    });

    // --- HOMEPAGE TABLET (768x1024) ---
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/", { waitUntil: "networkidle" });
    await preparePage(page);
    await page.screenshot({
      path: path.join(OUT_DIR, "home-tablet-768.png"),
      fullPage: true,
    });

    // --- HOMEPAGE MOBILE (390x844, DSF 2 via new context) ---
    const mobileContext = await page.context().browser()!.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2,
    });
    const mPage = await mobileContext.newPage();
    await mPage.goto("/", { waitUntil: "networkidle" });
    await preparePage(mPage);

    await mPage.screenshot({
      path: path.join(OUT_DIR, "home-mobile-390.png"),
      fullPage: true,
    });
    await mPage.screenshot({
      path: path.join(OUT_DIR, "hero-mobile-390.png"),
      fullPage: false,
    });

    await clipLocator(
      mPage,
      mPage.locator('[role="region"][aria-labelledby]'),
      "technology-slider-mobile.png"
    );
    await clipLocator(
      mPage,
      mPage.locator("#cloud-partners"),
      "cloud-partners-mobile.png"
    );
    await clipLocator(
      mPage,
      mPage.locator("#site-footer"),
      "footer-mobile.png"
    );

    // Mobile menu open & keyboard focus
    await mPage.evaluate(() => window.scrollTo(0, 0));
    await mPage.locator('button[aria-label="Open menu"]').focus();
    await mPage.keyboard.press("Enter");
    await mPage.waitForTimeout(100);
    await mPage.screenshot({
      path: path.join(OUT_DIR, "mobile-menu-open.png"),
      fullPage: false,
    });
    // Tab twice from Home -> Products -> Portfolio
    await mPage.keyboard.press("Tab");
    await mPage.keyboard.press("Tab");
    await mPage.screenshot({
      path: path.join(OUT_DIR, "mobile-menu-keyboard-focus.png"),
      fullPage: false,
    });

    // --- PRODUCTS ---
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/products", { waitUntil: "networkidle" });
    await preparePage(page);
    await page.screenshot({
      path: path.join(OUT_DIR, "products-desktop-1440.png"),
      fullPage: true,
    });
    await clipLocator(
      page,
      page.locator("#attendees"),
      "products-attendee-journey.png"
    );
    await clipLocator(
      page,
      page.locator("#organizers"),
      "products-organizers.png"
    );

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/products", { waitUntil: "networkidle" });
    await preparePage(page);
    await page.screenshot({
      path: path.join(OUT_DIR, "products-tablet-768.png"),
      fullPage: true,
    });

    await mPage.goto("/products", { waitUntil: "networkidle" });
    await preparePage(mPage);
    await mPage.screenshot({
      path: path.join(OUT_DIR, "products-mobile-390.png"),
      fullPage: true,
    });

    // --- COMPANY ---
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/company", { waitUntil: "networkidle" });
    await preparePage(page);
    await page.screenshot({
      path: path.join(OUT_DIR, "company-desktop-1440.png"),
      fullPage: true,
    });
    await clipLocator(
      page,
      page.locator("#operating-model"),
      "company-operating-model.png"
    );

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/company", { waitUntil: "networkidle" });
    await preparePage(page);
    await page.screenshot({
      path: path.join(OUT_DIR, "company-tablet-768.png"),
      fullPage: true,
    });

    await mPage.goto("/company", { waitUntil: "networkidle" });
    await preparePage(mPage);
    await mPage.screenshot({
      path: path.join(OUT_DIR, "company-mobile-390.png"),
      fullPage: true,
    });

    // --- CUSTOM 404 ---
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/this-page-does-not-exist", { waitUntil: "networkidle" });
    await preparePage(page);
    await page.screenshot({
      path: path.join(OUT_DIR, "custom-404-desktop.png"),
      fullPage: true,
    });

    await mPage.goto("/this-page-does-not-exist", { waitUntil: "networkidle" });
    await preparePage(mPage);
    await mPage.screenshot({
      path: path.join(OUT_DIR, "custom-404-mobile.png"),
      fullPage: true,
    });

    await mobileContext.close();
  });
});
