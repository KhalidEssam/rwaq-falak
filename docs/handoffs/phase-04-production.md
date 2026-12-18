# Rwaq Falak · Phase 04 production launch

18 December 2026 · Released by Codex at the owner's request · [Live site](https://rwaq.app/) · [GitHub](https://github.com/KhalidEssam/rwaq-falak)

**Live with three pages.** The sitemap lists Home, Products and Company. Contact stays hidden pending delivery verification. Privacy and Terms await approved content.

## Release record

The working tree started clean at `a2db33f` on `main`. The initial push published the existing history and annotated tags `phase-01` through `phase-03`. Commit `1f7cee5` added routing and production checks. Commit `959ceed` added the HTML response fix. The `phase-04` tag includes the release report.

| Component | Source | Version | Deployment | Traffic |
| --- | --- | --- | --- | --- |
| rwaq-falak | `959ceed` | `06dbcd11-2171-4359-b039-720021cca0ed` | `85ff8aeb-5bd4-45fd-8770-c9349e0891ad` | 100% |
| rwaq-falak-redirect | `1f7cee5` | `74be0c64-0f09-4fbe-88bc-63efbfff7d5a` | `d72952b3-2b18-42bd-8618-d435ac0172bf` | 100% |

Cloudflare confirmed the active versions and routes at 20:51 UTC. The final OpenNext Worker measured 4,777.73 KiB, 978.52 KiB gzip. The separate redirect Worker measured 0.31 KiB, 0.22 KiB gzip. Both have workers.dev and version preview URLs disabled. Production deployments are manual. A GitHub push alone does not redeploy the site.

## Routing and isolation

Both hostnames were already proxied through Cloudflare and returned 525 before release. The zone had zero Worker routes or Worker custom domains. Neither Worker name was in use. Wrangler lacked access to the underlying DNS and zone rules. The dashboard was unavailable through the browser connector. The release used [Cloudflare Routes](https://developers.cloudflare.com/workers/configuration/routing/routes/) on those existing records, leaving DNS, mail, SSL settings, zone redirects and Rwaq Meet unchanged.

| Pattern | Behavior |
| --- | --- |
| `https://rwaq.app/*` | [Site Worker](../../wrangler.jsonc) serves static assets and OpenNext pages. |
| `www.rwaq.app/*` | [Redirect Worker](../../redirect/wrangler.jsonc) sends HTTP 308 to the HTTPS apex, preserving path and query. |
| `http://rwaq.app/*` | The same redirect Worker upgrades the scheme. |

Keep the two records proxied. The Workers handle requests without relying on the previous origin. Removing the routes may expose the original 525 error.

## Verification

- **Before cutover.** An unindexed preview (`ab24c116-c1f7-41be-b258-74690db242cd`) passed page, PNG, robots, empty sitemap and 404 checks. The staging URL subsequently returned 404. Lint, typecheck, three redirect tests, Linux builds, Wrangler dry runs and all four local release tests passed.
- **First live run.** One early www request returned 525 during propagation. The site also received a [Cloudflare Web Analytics injection](https://developers.cloudflare.com/web-analytics/get-started/) absent from the reviewed local build. The [Worker entry point](../../worker.mjs) now appends `no-transform` to HTML while preserving other cache directives. Live pages and sampled 404 responses contained no analytics beacon on retest.
- **Final live run.** Six of six Playwright checks passed in Chrome at desktop and mobile widths. Verified HTTPS, single-hop www redirects including query strings, the social PNG and a missing path, exact three-page sitemap, robots, canonical and social URLs, font and asset delivery, internal anchors, history, mobile focus, slider wrap and HTTP 404 for unavailable pages.
- **HTTP entry.** Chrome reached the correct HTTPS product URL from both HTTP hosts. The browser upgraded the scheme before the request. Raw HTTP on this network was intercepted by the ISP before reaching Cloudflare. The raw edge redirect therefore has route and unit-test coverage only.
- **Email.** Cloudflare MX records were present at launch. Email Routing reported ready, with no matching enabled rule found for `info@rwaq.app` and catch-all disabled. No messages were sent. Confirm the destination and successful external receipt before enabling Contact and rebuilding.

## Live screenshots

Chrome loaded upright and italic fonts with no horizontal page overflow at either width. The automated axe scans reported zero violations across these six views. Physical-device, screen-reader and native 200% zoom checks remain unverified.

| Page | Desktop | Mobile |
| --- | --- | --- |
| [Home](https://rwaq.app/) | [1440 px](screenshots/phase-04/1440-home.png) | [390 px](screenshots/phase-04/390-home.png) |
| [Products](https://rwaq.app/products) | [1440 px](screenshots/phase-04/1440-products.png) | [390 px](screenshots/phase-04/390-products.png) |
| [Company](https://rwaq.app/company) | [1440 px](screenshots/phase-04/1440-company.png) | [390 px](screenshots/phase-04/390-company.png) |

## Repeat the release checks

Use the [Phase 03 local test procedure](phase-03-workers.md#reproduce-locally) and a clean Linux checkout with Node 22.23.2, npm 10.9.8 and installed Chrome. Use an authenticated Wrangler session only for deployment. Keep public build variables out of local environment files.

```bash
set -e
unset NEXT_DIST_DIR NEXT_PUBLIC_COMPANY_CONTACT_EMAIL EXPECT_CONTACT CAPTURE_WORKER TEST_PRODUCTION
export NEXT_PUBLIC_SITE_URL=https://rwaq.app
npm ci
npm run lint
npm run typecheck
node --test redirect/index.test.mjs
npm run build:worker
npm run check:worker
./node_modules/.bin/wrangler deploy --dry-run --config redirect/wrangler.jsonc
./node_modules/.bin/wrangler dev --local --ip 127.0.0.1 --port 8796 --inspector-port 9259
```

Run `npm run test:worker` in another terminal. Stop the local server. For an authorized release, confirm the account and current versions, then run the site deployment. Deploy the redirect only when its code or routing changes.

```bash
./node_modules/.bin/wrangler deploy --config wrangler.jsonc
./node_modules/.bin/wrangler deploy --config redirect/wrangler.jsonc
TEST_PRODUCTION=1 npm run test:worker -- --timeout=120000
```

## Recovery

For later regressions, restore the affected Worker's last verified version from the deployment history. The table above identifies this release's baseline for each Worker. Recheck all three route bindings separately, repeat live tests and record the recovered version. The initial site version `cdb2c6db-18fd-405a-a22f-0e84aad84a29` permitted automated analytics injection. Prefer the corrected version above. The unindexed preview is unsuitable for production. If no version can serve the site, use a tested holding response while repairing the origin. Keep DNS and unrelated services unchanged.
