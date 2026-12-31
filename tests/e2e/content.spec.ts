import { expect, test } from "@playwright/test";

const PROVIDERS = [
  { name: "AWS", role: "Background processing" },
  { name: "Vercel", role: "Web hosting and deployments" },
  { name: "Cloudflare", role: "Network connectivity" },
  { name: "Supabase", role: "Database and authentication" },
  { name: "Upstash", role: "Redis caching" },
];

const BANNED_CLAIMS = [
  "in-house",
  "under one roof",
  "every day",
  "Every product",
];

test.describe("content, providers, and preview SEO controls", () => {
  test("ownership statements, confirmed cloud providers, and banned claims checks pass", async ({
    page,
  }) => {
    // Home
    await page.goto("/");
    await expect(page).toHaveTitle(
      "Rwaq Falak — We Build and Operate Software Products"
    );
    await expect(page.locator("main")).toContainText(
      "Owned and operated by Rwaq Falak."
    );

    for (const provider of PROVIDERS) {
      const section = page.locator("#cloud-partners");
      await expect(section).toContainText(provider.name);
      await expect(section).toContainText(provider.role);
    }

    // Products
    await page.goto("/products");
    await expect(page).toHaveTitle("Products — Rwaq Falak");
    await expect(page.locator("main")).toContainText(
      "Developed, owned and operated by Rwaq Falak."
    );

    // Company
    await page.goto("/company");
    await expect(page).toHaveTitle("Company — Rwaq Falak");
    const owner = page.getByRole("region", { name: "Meet Khaled" });
    await expect(owner).toContainText("Khaled Esam is the owner of Rwaq Falak");
    const portfolio = owner.getByRole("link", { name: /View Khaled’s portfolio/ });
    await expect(portfolio).toHaveAttribute("href", "https://amkhaled.com/");
    await expect(portfolio).toHaveAttribute("rel", /noopener/);
    await expect(owner.getByRole("link", { name: "Explore our products" }))
      .toHaveAttribute("href", "/products");
    await expect(page.locator("main")).toContainText(
      "Developed, owned and operated by Rwaq Falak."
    );

    // Verify no banned claims or canonicals on any published route
    for (const route of ["/", "/products", "/company"]) {
      await page.goto(route);
      const bodyText = await page.locator("body").innerText();
      for (const phrase of BANNED_CLAIMS) {
        expect(bodyText, `Unexpected phrase "${phrase}" on ${route}`).not.toContain(
          phrase
        );
      }

      const robotsMeta = await page
        .locator('meta[name="robots"]')
        .getAttribute("content");
      expect(robotsMeta).toContain("noindex");
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    }
  });

  test("preview robots.txt disallows crawling and sitemap.xml is empty", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Disallow: /");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).not.toContain("<url>");
  });
});
