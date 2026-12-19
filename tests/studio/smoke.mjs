// Use only an isolated, disposable database. The test writes posts and images.
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
const url = process.env.STUDIO_TEST_DATABASE_URL;
assert(
  url &&
    url !== process.env.CMS_DATABASE_URL &&
    process.env.STUDIO_DISPOSABLE_DB === "yes",
  "Supply a dedicated test database and confirm it is disposable",
);
mkdirSync("test-results", { recursive: true });
const host = "http://127.0.0.1:3824",
  email = "test@example.invalid",
  uid = crypto.randomUUID(),
  cookie = "__Secure-neon-auth.session_token=local-test-only-session%3D";
const user = { email, emailVerified: true, id: uid };
let active = true,
  mail = 0;
const srv = createServer(async (req, res) => {
  let value = null;
  if (req.url === "/email-otp/send-verification-otp") {
    mail++;
    value = { success: true };
  }
  if (req.url === "/sign-in/email-otp") {
    res.setHeader("set-cookie", [cookie + "; HttpOnly; Secure; SameSite=Lax"]);
    value = { user };
  }
  if (
    req.url.startsWith("/get-session") &&
    req.headers.cookie === cookie &&
    active
  )
    value = {
      user,
      session: {
        userId: uid,
        createdAt: new Date(),
        expiresAt: new Date(Date.now() + 1000000),
      },
    };
  if (req.url === "/sign-out") {
    active = false;
    value = { success: true };
  }
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(value));
});
await new Promise((ok) => srv.listen(3825, "127.0.0.1", ok));
const env = {
  ...process.env,
  NEXT_PUBLIC_SITE_URL: "https://rwaq.app",
  CMS_ADMIN_USER_ID: uid,
  CMS_ADMIN_EMAIL: email,
  CMS_DATABASE_URL: url.toString(),
  NEON_AUTH_BASE_URL: "http://127.0.0.1:3825",
  NEXT_TELEMETRY_DISABLED: "1",
};
delete env.STUDIO_TEST_DATABASE_URL;
const child = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "dev",
    "--hostname",
    "127.0.0.1",
    "-p",
    "3824",
  ],
  { env, stdio: ["ignore", "pipe", "pipe"] },
);
child.stdout.resume();
child.stderr.resume();
let browser, pg;
try {
  for (let i = 0; i < 45; i++) {
    if (await fetch(host + "/admin").catch(() => null)) break;
    await new Promise((r) => setTimeout(r, 500));
  }
  browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  pg = await context.newPage();
  pg.setDefaultTimeout(15000);
  const field = (n) => pg.locator('main [name="' + n + '"]'),
    click = (v) => pg.locator('main button[value="' + v + '"]').click();
  const check = async (s) => {
    await pg
      .getByText(s, { exact: true })
      .first()
      .waitFor({ state: "visible" });
    console.log("OK", s);
    await pg.waitForLoadState("networkidle");
  };
  const testPost = (o, body) =>
    fetch(host + "/admin/action", {
      method: "POST",
      headers: { origin: o },
      body: new URLSearchParams(body),
    });
  await pg.goto(host + "/admin");
  await pg.waitForLoadState("networkidle");
  await check("Content studio");
  await pg.screenshot({ path: "test-results/cms-signin.png" });
  assert.equal((await testPost(host, { action: "publish" })).status, 401);
  assert.equal(
    (await testPost("https://example.invalid", { action: "request", email }))
      .status,
    403,
  );
  await testPost(host, { action: "request", email: "other@example.invalid" });
  assert.equal(mail, 0);
  await field("email").fill(email);
  await click("request");
  await field("code").fill("000000");
  await click("verify");
  await check("All content");
  const id = crypto.randomUUID().slice(0, 8);
  const shot = async (name) =>
    pg.screenshot({ path: "test-results/studio-" + name + ".png" });
  const fit = async () =>
    assert(
      await pg.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  await fit();
  await shot("mobile");
  await pg.setViewportSize({ width: 1360, height: 920 });
  await shot("desktop");
  await pg.goto(host + "/admin?create=portfolio");
  const body = pg.getByRole("textbox", { name: "Body", exact: true });
  await body.waitFor();
  await pg.waitForLoadState("networkidle");
  await field("title").fill("Studio " + id);
  await field("summary").fill("Product design");
  await body.fill("Public sample");
  await pg.keyboard.press("Control+a");
  await pg.getByRole("button", { name: "Bold", exact: true }).click();
  await pg
    .locator("input[type=file]")
    .setInputFiles("public/brand/rwaq-falak-social.png");
  await pg
    .locator('input[placeholder="Describe what’s visible"]')
    .fill("Brand mark");
  await pg.getByRole("button", { name: "Upload", exact: true }).click();
  const asset = pg.locator("input[name=image]");
  await asset.waitFor({ state: "attached" });
  const img = host + "/media/" + (await asset.inputValue());
  assert.equal((await fetch(img)).status, 404);
  await pg.locator("summary").filter({ hasText: "Search and social" }).click();
  await field("seo").fill("Test project " + id);
  await pg.getByRole("button", { name: "Preview", exact: true }).click();
  await pg.locator("article strong").waitFor();
  await pg.getByRole("button", { name: "Back to editing" }).click();
  await click("save");
  async function saved(s) {
    await pg.getByRole("status").filter({ hasText: s }).first().waitFor();
    await body.waitFor();
    await pg.waitForLoadState("networkidle");
    console.log("OK", s);
  }
  await saved("Draft saved");
  const url2 = host + "/portfolio/studio-" + id;
  assert.equal((await fetch(url2)).status, 404);
  const preview = await pg.getByRole("link", {name:"Preview saved portfolio"}).getAttribute("href");
  assert(preview?.startsWith("/admin/preview/"));
  assert.equal((await fetch(host+preview, {redirect:"manual"})).status,307);
  const [review] = await Promise.all([
    context.waitForEvent("page"),
    pg.getByRole("link", {name:"Preview saved portfolio"}).click(),
  ]);
  const orbit = review.getByRole("button", {name:"Pause orbit"});
  await review.emulateMedia({reducedMotion:"no-preference"});
  await review.waitForFunction(() => document.querySelector("h1 button circle:last-child")
    ?.getAnimations().length);
  await orbit.hover();
  await review.waitForFunction(() => document.querySelector("h1 button circle:last-child")
    ?.getAnimations().some(animation => animation.playbackRate === 3));
  await orbit.click();
  await review.getByRole("button", {name:"Resume orbit"}).waitFor();
  await review.getByRole("link", {name:"View Studio "+id+" case study"}).click();
  await review.getByRole("button", {name:"Enlarge screenshot"}).click();
  await review.locator("dialog[open]").waitFor();
  await review.keyboard.press("Escape");
  await review.locator("dialog").waitFor({state:"hidden"});
  await review.close();
  await shot("editor");
  await pg.setViewportSize({ width: 390, height: 844 });
  await fit();
  await shot("editor-mobile");
  await pg.setViewportSize({ width: 1360, height: 920 });
  await click("publish");
  await saved("Published");
  assert(
    (await (await fetch(host + "/products")).text()).includes(
      'href="/portfolio"',
    ),
  );
  const html = await (await fetch(url2)).text();
  assert(html.includes("Test project " + id));
  assert(html.includes("<strong>Public sample</strong>"));
  assert.equal((await fetch(img)).status, 200);
  assert(
    (await (await fetch(host + "/sitemap.xml")).text()).includes(
      "portfolio/studio-" + id,
    ),
  );
  const stale = {
    action: "save",
    kind: "portfolio",
    title: "Old copy",
    slug: "studio-" + id,
    revision: "1",
    id: await field("id").first().inputValue(),
    doc: JSON.stringify({
      type: "doc",
      content: [
        { type: "paragraph", content: [{ type: "text", text: "old" }] },
      ],
    }),
  };
  const saveAttempt = async () =>
    (
      await pg.request.post(host + "/admin/action", {
        headers: { origin: host },
        form: stale,
      })
    ).status();
  assert.equal(await saveAttempt(), 409);
  user.emailVerified = false;
  assert.equal(await saveAttempt(), 401);
  user.emailVerified = true;
  await body.fill("Private revision");
  await click("save");
  await saved("Draft saved");
  assert(!(await (await fetch(url2)).text()).includes("Private revision"));
  await pg.locator("summary").filter({ hasText: "Revision history" }).click();
  pg.on("dialog", (d) => d.accept());
  await pg.getByRole("button", { name: "Restore v1" }).click();
  await saved("Draft restored");
  assert.equal(await body.innerText(), "Public sample");
  await click("withdraw");
  await saved("Unpublished");
  assert.equal((await fetch(img)).status, 404);
  assert.equal((await fetch(url2)).status, 404);
  for (const k of ["blog", "updates"]) {
    await pg.goto(host + "/admin?create=" + k);
    await body.waitFor();
    await field("title").fill(k + " " + id);
    await body.fill("Example <tag>");
    await click("save");
    await saved("Draft saved");
    await click("publish");
    await saved("Published");
    const page = await fetch(host + "/" + k + "/" + k + "-" + id);
    assert.equal(page.status, 200);
    assert((await page.text()).includes("Example &lt;tag&gt;"));
    assert.equal((await fetch(host + "/" + k)).status, 200);
    assert(
      (await (await fetch(host + "/company")).text()).includes(
        'href="/' + k + '"',
      ),
    );
    await click("withdraw");
    await saved("Unpublished");
  }
  console.log("All studio flows passed");
} finally {
  await browser?.close();
  child.kill();
  srv.close();
}
