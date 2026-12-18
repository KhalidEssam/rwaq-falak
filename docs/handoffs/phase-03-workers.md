# Rwaq Falak · Phase 03 Worker verification

18 December 2026 · Codex · Local release candidate on `main`

**Ready for deployment review with Contact hidden.** Home, Products and Company passed on the local Cloudflare Workers runtime. A second build verified Contact using the supplied address. Public HTTPS and inbox delivery still need attention. No deployment, Git push, cloud resource creation, DNS change or outgoing email occurred.

## Revision and scope

Work began at `b34604e` with a clean tree. The annotated `phase-03` tag includes this report and screenshots. The [Phase 02 evidence](phase-02-opus-5-6.md) remains intact.

| Commit | Change |
| --- | --- |
| `14e90f3` | Pinned OpenNext 1.21.2 and Wrangler 4.176.0, updated the npm lockfile and added Worker configuration, scripts, ignored output paths and a commented environment example. Next.js remains locked at 15.5.31. |
| `54044c8` | Switched to local Urbanist with its license, added the approved social image and page metadata, tightened URL and email checks and added validation tests. |
| `8bc8b2f` | Added desktop and mobile Playwright checks for both real-domain profiles against a local Worker. |

The [Wrangler configuration](../../wrangler.jsonc) uses the `2026-06-01` compatibility date, `nodejs_compat`, `global_fetch_strictly_public`, `ASSETS` and `WORKER_SELF_REFERENCE`. The [OpenNext configuration](../../open-next.config.ts) uses the default Node runtime. The Worker has no domain routes or storage configuration. This change adds no analytics or forms. The English product presentation and Rwaq Meet support links remain separate from company enquiries.

## Results

The release build ran on Ubuntu under WSL with Node 22.23.2 and npm 10.9.8. Playwright used installed Chrome on Windows. The Windows install warned about blocked dependency install scripts. All Worker packaging, dry runs and runtime checks used the Linux installation.

| Check | Result |
| --- | --- |
| Clean Linux install, lint, typecheck and optimized Next.js builds | Passed. Lint, typecheck and the standalone Next.js profiles ran on Windows. |
| Unconfigured preview | 28 passed, 8 project-specific skips, zero failures. Crawling disabled and sitemap empty. |
| Isolated configured Next.js fixture | 1 passed using `www.example.com`, `enquiries@example.com` and `.next-configured`. |
| Worker with Contact hidden | 4 passed. Three pages returned 200 and appeared in the sitemap. Contact was absent from links and returned 404. |
| Worker with Contact enabled | 6 passed. Four pages returned 200 and appeared in the sitemap. The email link and copied value both matched `info@rwaq.app`. Contact had zero violations in the automated axe checks on both viewports. |

| Wrangler dry run | Worker size | Gzip | Static files |
| --- | ---: | ---: | ---: |
| Three pages | 4,777.34 KiB | 982.23 KiB | 55 |
| Four pages | 4,778.35 KiB | 978.50 KiB | 55 |

Both builds produced `.open-next/worker.js`. Sizes are observations from individual builds and can vary on rebuild. Wrangler exited after the dry run without uploading.

- **Routing and metadata.** Both profiles passed checks for canonical URLs, Open Graph URLs, large Twitter cards, image alternatives, indexability, robots, exact sitemap entries, internal fragments, history navigation and direct deep links. Privacy, Terms and an unknown URL returned HTTP 404.
- **Assets.** The local Worker served the referenced scripts, styles, two font files, license and logo. The 1200 × 630 [social image](../brand/rwaq-falak-social.png) returned PNG bytes identical to the approved file. The previous remote font timeout was resolved by loading both variable faces locally at weights 100–900. Both character maps included printable ASCII, curly quotes, copyright and em dash.
- **Interaction and layout.** Mobile keyboard focus stayed within the menu and returned to the trigger on Escape. The slider wrapped in both directions. The preview suite covered rapid input, reduced motion, scrolling and the JavaScript-disabled list. An additional Chrome check found no horizontal page overflow or overlapping header controls across all four pages at 320, 360, 390, 640, 720, 767, 768, 820, 1024, 1280, 1440 and 1920 CSS pixels.

## Visual review

The local four-page build shows the optional company contact actions. The three-page build omits them. Review of both widths found the approved logo, upright and italic headings, primary actions, product presentation and five provider rows intact.

| Page | Desktop · 1440 | Mobile · 390 |
| --- | --- | --- |
| Home | [Desktop](screenshots/phase-03/home-desktop.png) | [Mobile](screenshots/phase-03/home-mobile.png) |
| Products | [Desktop](screenshots/phase-03/products-desktop.png) | [Mobile](screenshots/phase-03/products-mobile.png) |
| Company | [Desktop](screenshots/phase-03/company-desktop.png) | [Mobile](screenshots/phase-03/company-mobile.png) |
| Contact | [Desktop](screenshots/phase-03/contact-desktop.png) | [Mobile](screenshots/phase-03/contact-mobile.png) |

## Reproduce locally

Use a clean Linux checkout with Node 22.23.2, npm 10.9.8 and Chrome installed. Keep local environment files out of the checkout. With WSL, use the Linux filesystem for builds and a separate Windows installation of the same revision for Chrome if preferred. Install dependencies in each environment independently. Commands below use Bash.

### Next.js profiles

The Playwright configurations start their own Next.js servers on ports 3188 and 3187. The configured suite supplies the reserved example values internally. During Windows verification the same builds and servers ran separately with `PW_EXTERNAL_SERVER=1`.

```bash
set -e
unset NEXT_PUBLIC_SITE_URL NEXT_PUBLIC_COMPANY_CONTACT_EMAIL NEXT_DIST_DIR PW_EXTERNAL_SERVER
export NEXT_TELEMETRY_DISABLED=1 WRANGLER_SEND_METRICS=false CI=1
npm ci
npm run lint
npm run typecheck
npm run test:e2e:configured
npm run build
npm run test:e2e
```

### Worker profiles

In the Linux build terminal, keep the normal `.next` directory. The two public settings are compiled into the build. Keep both unset for any publicly accessible preview. The following production settings are for local verification on loopback.

```bash
unset NEXT_DIST_DIR NEXT_PUBLIC_COMPANY_CONTACT_EMAIL
export NEXT_PUBLIC_SITE_URL=https://rwaq.app
verify_worker() {
  npm run build:worker &&
  npm run check:worker &&
  ./node_modules/.bin/wrangler dev --local --ip 127.0.0.1 --port 8796 --inspector-port 9259
}
verify_worker
```

When Wrangler is ready, run the three-page tests in a second terminal at the same revision.

```bash
unset EXPECT_CONTACT CAPTURE_WORKER
npm run test:worker -- --output=test-results/worker-default
```

Stop Wrangler with Ctrl+C. In the original terminal, rebuild the four-page profile.

```bash
export NEXT_PUBLIC_COMPANY_CONTACT_EMAIL=info@rwaq.app
verify_worker
```

Run the four-page checks in the second terminal. Omit `CAPTURE_WORKER=1` to preserve the committed screenshots.

```bash
EXPECT_CONTACT=1 CAPTURE_WORKER=1 npm run test:worker -- --output=test-results/worker-contact
```

Stop Wrangler and unset the email before rebuilding the three-page candidate. The last local run used the three-page profile. The package also exposes `npm run preview:worker` for the standard OpenNext preview. The checks above use Wrangler directly to fix the address and port.

## Release decision and recovery

1. **Hold public cutover.** Both `rwaq.app` and `www.rwaq.app` returned Cloudflare 525 during review. Confirm the account, Worker name, existing DNS records, routes and redirects. Record their prior state before changing anything. Verify trusted HTTPS on both hosts and a permanent www redirect preserving path and query before announcing launch.
2. **Keep Contact disabled pending receipt.** The authoritative DNS check returned no MX answer. Verify inbound delivery to the monitored inbox before setting the public email and rebuilding. The clipboard test exercised the UI only. Keep policies hidden pending approved text.
3. **Finish manual checks.** A physical phone, a screen reader and native 200% browser zoom remain unverified. There is no deployed Worker version ID. Follow the [release sequence](../release-rwaq-app.md#launch-sequence) after approval and record the chosen commit, profile, deployment ID and time.
4. **Recovery.** For a local comparison, build `b34604e` as a separate Next.js checkout. It predates Worker support. For a future failed first cutover, use a tested holding response or withdraw new bindings and restore the saved configuration. The previous 525 response is unhealthy. For later deployments restore the last verified Worker version and repeat route, asset, HTTPS and discovery checks. Keep the Rwaq Meet zone untouched.
