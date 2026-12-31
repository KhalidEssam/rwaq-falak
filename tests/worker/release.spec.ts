import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";
import { siteConfig } from "../../content/site-config";

const domain = "https://rwaq.app";
const withContact = process.env.EXPECT_CONTACT === "1";
const routes = ["/", "/products", "/portfolio", "/blog", "/blog/ar", "/company", "/book-a-meeting", ...(withContact ? ["/contact"] : [])];
const calendar = siteConfig.bookingUrl + "?gv=true";

// Keep CI deterministic. Verify Google's actual availability separately at release.
async function mockCalendar(page: Page) {
  await page.route(calendar, route => route.fulfill({ contentType: "text/html", body: "<p>Schedule</p>" }));
}
const imagePath = "/brand/rwaq-falak-social.png";
const brandAssets = ["/brand/urbanist/OFL.txt", "/brand/falak-lockup.svg", "/favicon.ico", "/apple-icon.png", "/icon.svg"];

async function openPage(page: Page, path: string) {
  return test.step(`Open ${path}`, async () => {
    // Next can keep prefetching after the page is usable.
    const response = await page.goto(path, { waitUntil: "domcontentloaded" });
    expect(response?.status(), path).toBe(200);
    await page.waitForLoadState("load");
    await expect(page.locator("main h1")).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.fonts.status)).toBe("loaded");
    return response;
  });
}

test.describe("Public HTTPS", { tag: "@http" }, () => {
  test("CMS sign-in is private and writes require a session and the site origin", async ({ request }) => {
    const page = await request.get("/admin");
    const reorder = await request.post("/admin/action", {
      headers: { origin: domain },
      form: { action: "reorder" },
    });
    expect(reorder.status()).toBe(401);
    expect(page.status()).toBe(200);
    expect(page.headers()["cache-control"]).toContain("no-store");
    const html = await page.text();
    expect(html.includes('name="robots" content="noindex, nofollow"')).toBe(true);
    expect(html.includes("Send sign-in code")).toBe(true);
    expect(html.includes("Save draft")).toBe(false);
    expect(/postgres(ql)?:\/\/|\.neonauth\.|@gmail\.com/i.test(html)).toBe(false);

    for (const [origin, status] of [[domain, 401], ["https://example.invalid", 403]] as const) {
      const result = await request.post("/admin/action", {
        headers: { origin },
        form: { action: "save" },
      });
      expect(result.status()).toBe(status);
    }
    // Exercise the provider request on the deployed runtime without sending any email.
    const expired = await request.post("/admin/action", {
      headers: { origin: domain, cookie: "__Host-rwaq-cms=expired-test-session" },
      form: { action: "save" },
    });
    expect(expired.status()).toBe(401);
    const upload = await request.post("/admin/action", {
      headers: { origin: domain, "content-type": "image/webp" },
      data: Buffer.from("invalid image"),
    });
    expect(upload.status()).toBe(401);
    const missing = await request.get("/media/00000000-0000-0000-0000-000000000000?preview=1");
    expect(missing.status()).toBe(404);
    expect(missing.headers()["cache-control"]).toContain("no-store");
    const demo = await request.get("/media/demo/00000000-0000-0000-0000-000000000000?preview=1", {
      headers: { range: "bytes=0-31" },
    });
    expect(demo.status()).toBe(404);
    expect(demo.headers()["cache-control"]).toContain("no-store");
    const preview = await request.get("/admin/preview/00000000-0000-0000-0000-000000000000", { maxRedirects: 0 });
    expect(preview.status()).toBe(307);
    expect(new URL(preview.headers().location!, domain).pathname).toBe("/admin");
  });

  test("www redirects directly to HTTPS on the apex, including assets and queries", async ({ request }) => {
    for (const path of ["/", "/products?from=www&name=a%2Fb", imagePath, "/missing-test"]) {
      const result = await request.get("https://www.rwaq.app" + path, { maxRedirects: 0 });
      expect(result.status(), path).toBe(308);
      expect(result.headers().location).toBe(domain + path);
      const destination = await request.get(domain + path, { maxRedirects: 0 });
      expect(destination.status(), path).toBe(path === "/missing-test" ? 404 : 200);
    }
  });

  test("site serves the deployed build, metadata and assets", async ({ request }) => {
    // During a Worker rollout, individual routes can briefly serve the previous build.
    const rollout = { timeout: 15_000, intervals: [500, 1000, 2000] };
    let buildId = "";
    await expect(async () => {
      const marker = await request.get("/BUILD_ID", { maxRedirects: 0 });
      expect(marker.status()).toBe(200);
      buildId = (await marker.text()).trim();
      expect(buildId).toMatch(/^[a-zA-Z0-9_-]+$/);
      if (process.env.EXPECTED_BUILD_ID) expect(buildId).toBe(process.env.EXPECTED_BUILD_ID);
    }).toPass(rollout);

    const assets = new Set(brandAssets);
    let homepageProjects: string[] = [];
    for (const path of routes) {
      let html = "";
      await expect(async () => {
        const page = await request.get(path, { maxRedirects: 0 });
        expect(page.status(), path).toBe(200);
        expect(page.headers()["content-type"]).toContain("text/html");
        expect(page.headers()["cache-control"]).toContain("no-transform");
        html = await page.text();
        expect(html.includes(buildId), `build ID on ${path}`).toBe(true);
      }).toPass(rollout);
      if (path === "/") {
        const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
        expect(head).toContain('<meta name="facebook-domain-verification" content="iazd3zapiu1gh3nzzfnbs2mj74qwnq"');
        homepageProjects = [...html.matchAll(/href="(\/portfolio\/[a-z0-9-]+)"/g)].map(m => m[1]!);
        for (const match of html.matchAll(/src="(\/portfolio\/logos\/[a-z0-9-]+\.webp|\/media\/[a-f0-9-]{36})"/g)) {
          assets.add(match[1]!);
        }
        expect(html).not.toMatch(/src="\/media\/[^"]+\?preview=/);
      }
      if (path === "/portfolio") {
        const projects = [...html.matchAll(/href="(\/portfolio\/[a-z0-9-]+)"/g)].map(m => m[1]!);
        expect(homepageProjects).toEqual(projects);
      }
      const url = path === "/" ? domain : domain + path;
      expect(html).toContain(`<link rel="canonical" href="${url}"`);
      expect(html).toContain(`<meta property="og:url" content="${url}"`);
      expect(html).toContain(`<meta property="og:image" content="${domain + imagePath}"`);
      expect(html).toContain('<meta name="twitter:card" content="summary_large_image"');
      expect(html).toContain('<meta name="robots" content="index, follow"');
      expect(html.includes('href="/contact"'), path).toBe(withContact);
      if (path === "/contact") expect(html).toContain('href="mailto:info@rwaq.app"');
      if (path === "/book-a-meeting") expect(html).toContain(`src="${calendar}"`);
      for (const match of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) {
        if (match[1]) assets.add(match[1]);
      }
    }
    expect([...assets].some(asset => asset.endsWith(".css"))).toBe(true);
    expect([...assets].some(asset => asset.endsWith(".js"))).toBe(true);
    await verifyAssetsAndDiscovery(request, assets);
  });
});

test("Worker serves the production routes, social assets and discovery files", async ({
  page, request, baseURL,
}) => {
  await mockCalendar(page);
  const assets = new Set(brandAssets);
  const fragments = new Map<string, Set<string>>();
  const links = new Set<string>();
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("requestfailed", request => {
    const reason = request.failure()?.errorText;
    const url = new URL(request.url());
    // Navigation can cancel background chunks and icons. Fetch each cancelled
    // asset directly after visiting all pages so broken URLs still fail.
    if (reason === "net::ERR_ABORTED" && url.origin === baseURL) {
      if (url.pathname.startsWith("/_next/static/") ||
          (request.resourceType() === "other" && brandAssets.includes(url.pathname))) {
        assets.add(url.pathname + url.search);
        return;
      }
      if (request.resourceType() === "fetch" && routes.includes(url.pathname)) return;
    }
    errors.push(`${request.resourceType()} ${url.pathname}: ${reason}`);
  });
  page.on("response", response => {
    if (response.status() >= 400) errors.push(response.url());
  });

  for (const route of routes) {
    const response = await openPage(page, route);
    // Lazy covers can still be in flight after load. Verify each one before
    // navigating away so Chrome doesn't cancel a valid image request.
    if (route === "/portfolio" || route.startsWith("/blog")) {
      await page.locator("main article img").evaluateAll(async (images) => {
        await Promise.all(images.map(async (el) => {
          const image = el as HTMLImageElement;
          image.loading = "eager";
          await image.decode();
        }));
      });
    }
    expect(response?.headers()["cache-control"]).toContain("no-transform");
    await expect(page.locator("h1")).toHaveCount(1);
    if (route === "/company") {
      const owner = page.getByRole("region", { name: "Meet Khaled" });
      await expect(owner.getByRole("link", { name: /View Khaled’s portfolio/ }))
        .toHaveAttribute("href", "https://amkhaled.com/");
      await owner.locator("img").evaluate((image: HTMLImageElement) => image.decode());
    }
    const head = page.locator("head");
    const meta = (name: string) => head.locator(`meta[property="${name}"],meta[name="${name}"]`);
    const expected = new URL(route, domain).href;
    expect(new URL(await head.locator('link[rel="canonical"]').getAttribute("href") || "").href).toBe(expected);
    expect(new URL(await meta("og:url").getAttribute("content") || "").href).toBe(expected);
    await expect(meta("robots")).toHaveAttribute("content", "index, follow");
    await expect(meta("twitter:card")).toHaveAttribute("content", "summary_large_image");
    for (const provider of ["og", "twitter"]) {
      await expect(meta(provider + ":image")).toHaveAttribute("content", domain + imagePath);
      await expect(meta(provider + ":image:alt")).toHaveAttribute("content", /Rwaq Falak/);
    }
    await expect(meta("og:image:width")).toHaveAttribute("content", "1200");
    await expect(meta("og:image:height")).toHaveAttribute("content", "630");
    expect(await page.locator('a[href="/contact"]').count() > 0).toBe(withContact);

    const details = await page.evaluate(() => {
      return {
        ids: Array.from(document.querySelectorAll("[id]"), el => el.id),
        links: Array.from(document.links, el => el.href),
        assets: performance.getEntriesByType("resource").map(entry => entry.name),
      };
    });
    fragments.set(route, new Set(details.ids));
    for (const href of details.links) links.add(href);
    for (const url of details.assets) {
      if (route === "/book-a-meeting" && url === calendar) continue;
      if (url.startsWith("data:")) continue;
      const asset = new URL(url);
      expect(asset.origin, url).toBe(baseURL);
      if (asset.pathname.startsWith("/_next/static/") || asset.pathname.startsWith("/brand/")) {
        assets.add(asset.pathname);
      }
    }
    if (process.env.CAPTURE_WORKER === "1") {
      await page.screenshot({
        path: `docs/handoffs/screenshots/phase-03/${route.slice(1) || "home"}-${test.info().project.name}.png`,
        fullPage: true,
        animations: "disabled",
      });
    }
  }
  expect(errors).toEqual([]);
  for (const href of links) {
    const url = new URL(href);
    if (url.origin !== baseURL) {
      expect(
        url.origin === "https://rwaq-meet.com" ||
          href === siteConfig.kdeckUrl ||
          href === siteConfig.kdeckStoreUrl ||
          href === siteConfig.youtaUrl ||
          href === siteConfig.ownerPortfolioUrl ||
          href === siteConfig.bookingUrl ||
          (withContact && href === "mailto:info@rwaq.app"),
        href
      ).toBe(true);
      continue;
    }
    if (url.pathname === "/updates" || /^\/(blog|portfolio)\/[a-z0-9-]+$/.test(url.pathname)) {
      expect((await request.get(url.pathname)).status()).toBe(200);
      continue;
    }
    expect(routes).toContain(url.pathname);
    if (url.hash) expect(fragments.get(url.pathname)?.has(url.hash.slice(1)), href).toBe(true);
  }
  await verifyAssetsAndDiscovery(request, assets);
});

async function verifyAssetsAndDiscovery(request: APIRequestContext, assets: Set<string>) {
  expect([...assets].filter(path => path.endsWith(".woff2")).length).toBeGreaterThanOrEqual(2);
  const paths = Array.from(assets);
  for (let i = 0; i < paths.length; i += 5) {
    await Promise.all(paths.slice(i, i + 5).map(async path => {
      const asset = await request.get(path, { maxRedirects: 0 });
      expect(asset.status(), path).toBe(200);
      expect(asset.headers()["content-type"], path).not.toContain("text/html");
    }));
  }
  const image = await request.get(imagePath);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toContain("image/png");
  expect((await image.body()).equals(readFileSync("docs/brand/rwaq-falak-social.png"))).toBe(true);
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Allow: /");
  expect(await robots.text()).toContain(`Sitemap: ${domain}/sitemap.xml`);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const urls = Array.from((await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]!);
  const base = routes.map(route => domain + route);
  expect(urls).toEqual(expect.arrayContaining(base));
  for (const url of urls.filter(url => !base.includes(url))) {
    expect(url).toMatch(/^https:\/\/rwaq\.app\/(blog|updates|portfolio)(\/[a-z0-9-]+)?$/);
  }
  for (const path of ["/privacy", "/terms", "/missing-test", ...(!withContact ? ["/contact"] : [])]) {
    expect((await request.get(path, { maxRedirects: 0 })).status(), path).toBe(404);
  }
}

test("Youta opens from each product listing and offers a new bouquet", async ({ page }) => {
  for (const route of ["/", "/products", "/company"]) {
    await openPage(page, route);
    for (const region of ["main", "footer"]) {
      const visit = page.locator(region).getByRole("link", { name: /^Visit Youta/ });
      await expect(visit).toHaveAttribute("href", "https://youta.rwaq.app/");
      await expect(visit).toHaveAttribute("rel", /noopener/);
    }
    if (route === "/company") {
      await expect(page.getByRole("link", { name: "Explore Youta" })).toHaveAttribute("href", "/products#youta");
      continue;
    }
    if (route === "/products") {
      await page.getByRole("link", { name: "Explore Youta" }).click();
      await expect(page).toHaveURL(/\/products#youta$/);
    }
    const section = page.locator("#youta");
    await expect(section).toContainText("owned and operated by Rwaq Falak");
    const art = section.getByRole("img");
    await expect(art).toBeVisible();
    const initial = await art.innerHTML();
    await section.getByRole("button", { name: "New bouquet" }).press("Enter");
    await expect(section.getByRole("status")).toHaveText("Bouquet 2 generated");
    expect(await art.innerHTML()).not.toEqual(initial);
    expect(await art.evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("KDeck is an owned product with an interactive preview and direct links", async ({ page }) => {
  for (const route of ["/", "/products", "/company"]) {
    await openPage(page, route);
    await expect(page.locator("footer")).toContainText("owns and operates Rwaq Meet, KDeck and Youta");
    for (const region of ["main", "footer"]) {
      const link = page.locator(region).getByRole("link", { name: /^Visit KDeck/ });
      await expect(link).toHaveAttribute("href", "https://kdeck.rwaq.app/");
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);
    }
    if (route === "/company") continue;
    const section = page.locator("#kdeck");
    if (route === "/products") {
      await page.getByRole("link", {name:"Explore KDeck"}).click();
      await expect(page).toHaveURL(/\/products#kdeck$/);
      await expect(section).toBeInViewport();
      await expect.poll(() => page.evaluate(() => {
        const label = document.querySelector("#kdeck .section-eyebrow")!;
        return label.getBoundingClientRect().top - document.querySelector("header")!.getBoundingClientRect().bottom;
      })).toBeGreaterThanOrEqual(0);
      if (process.env.CAPTURE_KDECK) {
        await page.screenshot({path:test.info().outputPath("kdeck-anchor.png")});
      }
    }
    await expect(section).toContainText("Developed, owned and operated by Rwaq Falak.");
    await expect(section.getByRole("heading", { name: "Your PC in your pocket." })).toBeVisible();
    await expect(section).toContainText("WebRTC");
    await expect(section).toContainText("internal testing on Google Play");
    const store = section.getByRole("link", { name: /^Microsoft Store/ });
    await expect(store).toHaveAttribute("href", "https://apps.microsoft.com/detail/9mx3tgmfxkw7");
    await expect(store).toHaveAttribute("rel", /noopener/);
    await expect(section.getByRole("button", { name: "Live" })).toHaveAttribute("aria-pressed", "true");
    await expect(section).toContainText("automatically follows the cursor");
    for (const screen of ["Home", "Live", "Deck"]) {
      const control = section.getByRole("button", { name: screen, exact: true });
      await control.click();
      await expect(control).toHaveAttribute("aria-pressed", "true");
      if (screen !== "Deck") {
        await expect(section.getByRole("img")).toHaveAccessibleName(new RegExp(screen));
        await section.locator("img").evaluateAll(images =>
          Promise.all(images.map(image => (image as HTMLImageElement).decode()))
        );
      }
    }
    for (const mode of ["Editing", "Coding", "Streaming"]) {
      const option = section.getByRole("button", { name: mode });
      await option.click();
      await expect(option).toHaveAttribute("aria-pressed", "true");
      await expect(section.getByRole("img")).toHaveAccessibleName(new RegExp(mode + " controls"));
    }
    await section.getByRole("button", { name: "Live" }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if (process.env.CAPTURE_KDECK && route === "/products") {
      await section.screenshot({path:test.info().outputPath("kdeck.png")});
    }
  }
});

test("The homepage offers a 15-minute meeting and keeps the product link", async ({ page }) => {
  await mockCalendar(page);
  await openPage(page, "/");
  const hero = page.locator('section[aria-labelledby="hero-heading"]');
  await expect(hero).toContainText("15-minute");
  const booking = hero.getByRole("link", { name: /^Book a meeting session/ });
  await expect(booking).toBeVisible();
  expect(siteConfig.bookingUrl).toMatch(/^https:\/\/calendar\.google\.com\/calendar\/appointments\/schedules\/[\w-]+$/);
  await expect(booking).toHaveAttribute("href", "/book-a-meeting");
  await expect(booking).not.toHaveAttribute("target", "_blank");
  await expect(page.locator("main").getByRole("link", { name: /^Visit Rwaq Meet/ })).toHaveAttribute("href", siteConfig.productUrl);
  await booking.click();
  await expect(page).toHaveURL(/\/book-a-meeting$/);
  const frame = page.locator("main iframe");
  await expect(frame).toHaveAttribute("src", calendar);
  await expect(frame).toHaveAttribute("title", /15-minute/);
  await expect(frame.contentFrame().getByText("Schedule")).toBeVisible();
  await expect(page.getByRole("link", { name: /Open Google Calendar/ })).toHaveAttribute("href", siteConfig.bookingUrl);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

if (process.env.CHECK_LIVE_CALENDAR === "1") {
  test("The live Google schedule renders inside the meeting page", async ({ page }) => {
    await openPage(page, "/");
    await page.getByRole("link", { name: "Book a meeting session" }).click();
    await expect(page).toHaveURL(/\/book-a-meeting$/);
    const frame = page.frameLocator("main iframe");
    await expect(frame.locator("body")).toContainText(/15\s*min/i, { timeout: 25000 });
    await expect(frame.getByRole("button").first()).toBeVisible();
    await expect(page).toHaveURL(/\/book-a-meeting$/);
  });
}

test("Blogs navigation and language switch work on both indexes", async ({ page, isMobile }) => {
  if (!isMobile) await page.setViewportSize({width:768, height:1024});
  await openPage(page, "/");
  if (isMobile) await page.getByRole("button", {name:"Open menu"}).click();
  await page.getByRole("navigation", {name:"Primary"}).getByRole("link", {name:"Blogs"}).click();
  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.locator('link[rel="icon"][href^="/favicon.ico"]')).toHaveCount(1);
  if (process.env.CAPTURE_BLOG) {
    await page.waitForLoadState("load");
    await page.screenshot({path: test.info().outputPath("blog.png")});
  }
  await page.locator("main [hreflang=ar]").click();
  await expect(page).toHaveURL(/\/blog\/ar$/);
  await expect(page.locator('main [lang="ar"][dir=rtl] h1')).toHaveText("المدونة");
  await expect.poll(() => page.evaluate(() => Array.from(document.fonts)
    .find(font => font.family === "Alexandria")?.status)).toBe("loaded");
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", domain + "/blog");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const first = page.locator("main article a").first();
  if (await first.count()) {
    await first.click();
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "ar_EG");
    await expect(page.locator('main [dir=rtl] .publication')).toBeVisible();
    const data = JSON.parse(await page.locator('main script[type="application/ld+json"]').innerText());
    expect(data["@type"]).toBe("BlogPosting");
    expect(data.inLanguage).toBe("ar");
    if (process.env.CAPTURE_BLOG) {
      await page.waitForLoadState("load");
      await page.screenshot({path: test.info().outputPath("article.png")});
    }
  }
});

test("Portfolio is reachable through primary navigation", async ({ page, isMobile }) => {
  await openPage(page, "/");
  const menu = page.getByRole("button", { name: "Open menu" });
  if (isMobile) await menu.click();
  const nav = page.getByRole("navigation", { name: "Primary" });
  const portfolio = nav.getByRole("link", { name: "Portfolio" });
  await portfolio.click();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(page.locator("main h1")).toContainText("Our work");
  if (isMobile) await menu.click();
  await expect(portfolio).toHaveAttribute("aria-current", "page");
});

test("keyboard focus, slider wrap, deep links and browser history", async ({ page, isMobile }) => {
  await openPage(page, "/");
  if (isMobile) {
    const open = page.getByRole("button", { name: "Open menu" });
    await open.press("Enter");
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(page.getByRole("button", { name: "Close menu" })).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(nav.getByRole("link").last()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(open).toBeFocused();
  }
  const track = page.locator("[data-slider-track=tool]");
  await page.getByRole("button", { name: "Previous tools" }).press("Enter");
  await expect.poll(() => track.evaluate(el => el.scrollWidth - el.clientWidth - el.scrollLeft)).toBeLessThanOrEqual(2);
  const slider = page.getByRole("region", { name: "Our tech stack" });
  await expect(slider.locator('[aria-live="polite"]')).toContainText("through Sentry");
  await page.getByRole("button", { name: "Next tools" }).press("Enter");
  await expect.poll(() => track.evaluate(el => el.scrollLeft)).toBe(0);
  await openPage(page, "/products#how-it-works");
  await expect(page.locator("#how-it-works")).toBeInViewport();
  await page.locator('main a[href="/#cloud-partners"]').first().click();
  await expect(page.locator("#cloud-partners")).toBeInViewport();
  await page.goBack();
  await expect(page).toHaveURL(/products#how-it-works$/);
  await page.goForward();
  await expect(page).toHaveURL(/\/#cloud-partners$/);
});

if (withContact) {
  test("Contact rejects off-site, empty and oversized requests without sending mail", async ({ request }) => {
    for (const [origin, data, status] of [
      ["https://example.org", {}, 403],
      [domain, {}, 400],
      [domain, { message: "x".repeat(17000) }, 413],
    ] as const) {
      const res = await request.post("/api/contact", { headers: { origin }, data });
      expect(res.status()).toBe(status);
      expect(res.headers()["cache-control"]).toContain("no-store");
    }
  });

  test("Contact keeps the message on failure and shows the receipt after retry", async ({ page }) => {
    let attempts = 0;
    await page.route("**/api/contact", route => {
      attempts++;
      return route.fulfill(attempts === 1
        ? { status: 429, json: {} }
        : { json: { reference: "RF-1234567890", confirmed: true } });
    });
    await openPage(page, "/contact");
    const submit = page.getByRole("button", { name: "Send enquiry" });
    await submit.click();
    expect(attempts).toBe(0);
    await page.getByLabel("Your name").fill("Test User");
    await page.getByRole("textbox", { name: "Email address" }).fill("test@example.org");
    await page.getByLabel("Message", { exact: true }).fill("A test enquiry");
    await submit.click();
    await expect(page.getByRole("form").getByRole("alert")).toContainText("wait a minute");
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue("A test enquiry");
    await submit.click();
    await expect(page.getByText("Reference RF-1234567890")).toBeVisible();
    await expect(page.getByText("test@example.org")).toBeVisible();
    expect(attempts).toBe(2);
  });

  test("Contact is accessible and copies the correct address", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await openPage(page, "/contact");
    await expect(page.locator('a[href="mailto:info@rwaq.app"]')).toBeVisible();
    const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(audit.violations).toEqual([]);
    await page.getByRole("button", { name: "Copy email address" }).click();
    await expect(page.locator('[aria-live="polite"]')).toHaveText("Email address copied.");
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("info@rwaq.app");
  });
}
