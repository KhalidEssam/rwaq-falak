import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/products", "/company", "/this-page-does-not-exist"];

test.describe("accessibility", () => {
  test("axe-core WCAG 2.2 AA scan passes with zero violations and landmarks/skip-link work", async ({
    page,
  }) => {
    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);

      await expect(page.locator("header")).toHaveCount(1);
      await expect(page.locator("main")).toHaveCount(1);
      await expect(page.locator("footer")).toHaveCount(1);
      expect(await page.locator("nav:visible").count()).toBeGreaterThanOrEqual(
        1
      );

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();

      expect(
        results.violations,
        `Accessibility violations on ${route}: ${JSON.stringify(results.violations, null, 2)}`
      ).toEqual([]);
    }

    // Verify skip link moves focus to #main-content
    await page.goto("/");
    const skipLink = page.locator("a.skip-link");
    await skipLink.focus();
    await page.keyboard.press("Enter");
    expect(
      await page.evaluate(() => document.activeElement?.id)
    ).toBe("main-content");
  });
});
