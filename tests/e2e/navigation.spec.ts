import { expect, test } from "@playwright/test";
import { siteConfig } from "../../content/site-config";

const PUBLISHED_ROUTES = ["/", "/products", "/portfolio", "/company"] as const;

test.describe("navigation and HTTP routes", () => {
  test("published pages load cleanly with one H1 and zero console or hydration errors", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(err.message);
    });

    for (const route of PUBLISHED_ROUTES) {
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("logo returns home and active desktop navigation uses aria-current", async ({
    page,
  }, testInfo) => {
    await page.goto("/products");
    await page.locator('header a[aria-label="Rwaq Falak — Home"]').click();
    await expect(page).toHaveURL(/\/$/);

    if (testInfo.project.name === "desktop") {
      await expect(
        page.locator('header nav a[aria-current="page"]')
      ).toHaveText("Home");

      await page.goto("/products");
      await expect(
        page.locator('header nav a[aria-current="page"]')
      ).toHaveText("Products");

      await page.locator('header nav a[href="/portfolio"]').click();
      await expect(page.locator('header nav a[aria-current="page"]')).toHaveText("Portfolio");

      await page.goto("/company");
      await expect(
        page.locator('header nav a[aria-current="page"]')
      ).toHaveText("Company");
    }
  });

  test("every internal link resolves with HTTP 200 and valid hash targets", async ({
    page,
    request,
  }) => {
    const internalLinks = new Set<string>();

    for (const route of PUBLISHED_ROUTES) {
      await page.goto(route);
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll("header a, main a, footer a"))
          .map((a) => a.getAttribute("href"))
          .filter((href): href is string => Boolean(href))
      );

      for (const href of hrefs) {
        if (href.startsWith("/") || href.startsWith("#")) {
          const resolved = href.startsWith("#") ? `${route}${href}` : href;
          internalLinks.add(resolved);
        } else {
          const url = new URL(href);
          expect(
            href === "https://kdeck.rwaq.app/" ||
              href === siteConfig.youtaUrl ||
              href === siteConfig.kdeckStoreUrl ||
              href === siteConfig.bookingUrl ||
              url.hostname === "rwaq-meet.com" ||
              url.hostname.endsWith(".rwaq-meet.com")
          ).toBe(true);
        }
      }

      await expect(page.locator('a[href="/contact"]')).toHaveCount(0);
      await expect(
        page.locator("a, button", { hasText: /get in touch/i })
      ).toHaveCount(0);
    }

    for (const target of internalLinks) {
      const [pathPart, hashPart] = target.split("#");
      const res = await request.get(pathPart || "/");
      expect(res.status(), `Failed GET ${target}`).toBe(200);

      if (hashPart) {
        await page.goto(target);
        await expect(page.locator(`[id="${hashPart}"]`)).toHaveCount(1);
      }
    }
  });

  test("unconfigured, unpublished, and unknown routes return HTTP 404", async ({
    page,
    request,
  }) => {
    for (const missingPath of [
      "/contact",
      "/privacy",
      "/terms",
      "/this-page-does-not-exist",
    ]) {
      const res = await request.get(missingPath);
      expect(res.status(), `Expected 404 for ${missingPath}`).toBe(404);
    }

    const pageRes = await page.goto("/this-page-does-not-exist");
    expect(pageRes?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText("We couldn't find");
  });

  test("browser back and forward navigation and cloud-partners anchor offset work", async ({
    page,
  }) => {
    await page.goto("/");
    await page.goto("/products");
    await page.goto("/company");

    await page.goBack();
    await expect(page).toHaveURL(/\/products$/);

    await page.goForward();
    await expect(page).toHaveURL(/\/company$/);

    await page.goto("/products");
    await page.locator('a[href="/#cloud-partners"]').first().click();
    await expect(page).toHaveURL(/\/#cloud-partners$/);
    await page.waitForTimeout(400);

    const clearance = await page.evaluate(() => {
      const header = document.querySelector("header");
      const heading = document.getElementById("cloud-partners-heading");
      if (!header || !heading) return null;
      return {
        headerBottom: header.getBoundingClientRect().bottom,
        headingTop: heading.getBoundingClientRect().top,
      };
    });

    expect(clearance).not.toBeNull();
    expect(clearance!.headingTop).toBeGreaterThanOrEqual(
      clearance!.headerBottom
    );
  });
});
