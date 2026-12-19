import { expect, test } from "@playwright/test";

test.describe("mobile menu focus management", () => {
  test.beforeEach(({ }, testInfo) => {
    test.skip(
      testInfo.project.name !== "mobile",
      "Mobile menu checks apply only to the mobile project"
    );
  });

  test("keyboard open, Tab/Shift+Tab cycling, inert background, Escape, navigation close, and desktop resize", async ({
    page,
  }) => {
    await page.goto("/");

    const openTrigger = page.locator('button[aria-label="Open menu"]');
    await openTrigger.focus();
    await page.keyboard.press("Enter");

    const closeTrigger = page.locator('button[aria-label="Close menu"]');
    await expect(closeTrigger).toHaveAttribute("aria-expanded", "true");

    // Wait for requestAnimationFrame initial focus on Home
    await expect
      .poll(async () =>
        page.evaluate(() => document.activeElement?.textContent?.trim())
      )
      .toBe("Home");

    // Background landmarks must be inert and html scroll locked
    expect(
      await page.locator("#main-content").getAttribute("inert")
    ).not.toBeNull();
    expect(
      await page.locator("#site-footer").getAttribute("inert")
    ).not.toBeNull();
    expect(
      await page.evaluate(() => document.documentElement.style.overflow)
    ).toBe("hidden");

    // Tab through the full navigation, then wrap back to the close trigger.
    const expectedLabels = ["Products", "Portfolio", "Company", "Close menu", "Home"];
    for (const label of expectedLabels) {
      await page.keyboard.press("Tab");
      const active = await page.evaluate(() => {
        const el = document.activeElement;
        return {
          inHeader: Boolean(el?.closest("header")),
          inMain: Boolean(el?.closest("#main-content")),
          inFooter: Boolean(el?.closest("#site-footer")),
          label: el?.getAttribute("aria-label") || el?.textContent?.trim() || "",
        };
      });
      expect(active.inHeader).toBe(true);
      expect(active.inMain).toBe(false);
      expect(active.inFooter).toBe(false);
      expect(active.label).toBe(label);
    }

    // Shift+Tab from Home -> Close trigger -> Company
    await page.keyboard.press("Shift+Tab");
    expect(
      await page.evaluate(
        () => document.activeElement?.getAttribute("aria-label") ?? ""
      )
    ).toBe("Close menu");

    await page.keyboard.press("Shift+Tab");
    expect(
      await page.evaluate(() => document.activeElement?.textContent?.trim())
    ).toBe("Company");

    // Escape closes menu and restores focus to trigger
    await page.keyboard.press("Escape");
    await expect(openTrigger).toHaveAttribute("aria-expanded", "false");
    expect(
      await page.evaluate(
        () => document.activeElement?.getAttribute("aria-label") ?? ""
      )
    ).toBe("Open menu");
    expect(
      await page.evaluate(() => document.documentElement.style.overflow)
    ).toBe("");
    expect(await page.locator("#main-content").getAttribute("inert")).toBeNull();

    // Selecting a link closes the menu and navigates cleanly
    await openTrigger.click();
    await expect(closeTrigger).toHaveAttribute("aria-expanded", "true");
    await page.locator('#main-content').waitFor();
    await page.locator('header nav[aria-label="Primary"] a[href="/products"]').last().click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.locator('button[aria-expanded="true"]')).toHaveCount(0);
    expect(
      await page.evaluate(() => document.documentElement.style.overflow)
    ).toBe("");

    // Resizing from mobile to desktop while open cleans up menu, inert, and scroll lock
    await page.goto("/");
    await openTrigger.click();
    await expect(closeTrigger).toHaveAttribute("aria-expanded", "true");
    await page.setViewportSize({ width: 1024, height: 800 });
    await expect(page.locator('button[aria-expanded="true"]')).toHaveCount(0);
    expect(await page.locator("#main-content").getAttribute("inert")).toBeNull();
    expect(
      await page.evaluate(() => document.documentElement.style.overflow)
    ).toBe("");
  });
});
