import { expect, test } from "@playwright/test";

test.describe("configured production environment", () => {
  test("exposes /contact, canonical URLs, og:url, indexing, and updated sitemap", async ({
    page,
    request,
  }) => {
    const contactRes = await page.goto("/contact", { waitUntil: "networkidle" });
    expect(contactRes?.status()).toBe(200);
    await expect(page).toHaveTitle("Contact — Rwaq Falak");
    await expect(page.locator('a[href="mailto:enquiries@example.com"]')).toBeVisible();
    await expect(
      page.getByRole("button", { name: /copy email address/i })
    ).toBeVisible();

    // Header Get in touch and Footer Contact
    await expect(
      page.locator('header a[href="/contact"]', { hasText: "Get in touch" })
    ).toBeVisible();
    await expect(
      page.locator('footer a[href="/contact"]', { hasText: "Contact" })
    ).toBeVisible();

    // Route-specific canonicals, og:url, and indexable robots meta
    const expectedCanonicals: Array<{ path: string; canonical: RegExp }> = [
      { path: "/", canonical: /^https:\/\/www\.example\.com\/?$/ },
      { path: "/products", canonical: /^https:\/\/www\.example\.com\/products$/ },
      { path: "/company", canonical: /^https:\/\/www\.example\.com\/company$/ },
      { path: "/contact", canonical: /^https:\/\/www\.example\.com\/contact$/ },
    ];

    for (const item of expectedCanonicals) {
      await page.goto(item.path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        item.canonical
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        "content",
        item.canonical
      );
      const robots = await page
        .locator('meta[name="robots"]')
        .getAttribute("content");
      expect(robots).toContain("index");
      expect(robots).not.toContain("noindex");
    }

    // robots.txt and sitemap.xml
    const robotsTxt = await (await request.get("/robots.txt")).text();
    expect(robotsTxt).toContain("Allow: /");
    expect(robotsTxt).toContain("Sitemap: https://www.example.com/sitemap.xml");

    const sitemapXml = await (await request.get("/sitemap.xml")).text();
    expect(sitemapXml).toContain("<loc>https://www.example.com/</loc>");
    expect(sitemapXml).toContain("<loc>https://www.example.com/products</loc>");
    expect(sitemapXml).toContain("<loc>https://www.example.com/company</loc>");
    expect(sitemapXml).toContain("<loc>https://www.example.com/contact</loc>");
    expect(sitemapXml).not.toContain("/privacy");
    expect(sitemapXml).not.toContain("/terms");

    // Draft policy routes remain 404
    expect((await request.get("/privacy")).status()).toBe(404);
    expect((await request.get("/terms")).status()).toBe(404);
  });
});
