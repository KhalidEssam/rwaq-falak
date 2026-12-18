# Rwaq Falak · Release review for rwaq.app

18 December 2026 · **Live on Cloudflare Workers.** See [production operations](production.md) for the GitHub Actions workflow, Contact settings and recovery. The [Phase 04 report](handoffs/phase-04-production.md) records the original launch.

## Pre-launch review history

**Phase 03 completed locally.** See the [Worker verification report](handoffs/phase-03-workers.md) for the release candidate, measurements, screenshots and reproduction steps. The three-page profile is ready for deployment review. Enable Contact only after the inbox operator confirms receipt of a message from outside the domain.

## Reviewed baseline

The local `phase-02` tag points to `ae33e7e`. Application work is in `8cb3401`, tests in `e7ba9ae`. [Opus report and screenshots](handoffs/phase-02-opus-5-6.md) · [Worker implementation brief](implementation-03.md) · [Social image](brand/rwaq-falak-social.png).

| Independent check | Result |
| --- | --- |
| Code and visuals | Reviewed the home, product and company layouts, mobile navigation, slider synchronization, company copy, configuration and metadata. Product imagery remains optional for this text-based edition. |
| Default local preview | 28 tests passed, eight project-specific skips, zero failures. The suite includes accessibility, link checks, mobile menu focus, slider and responsive layout. |
| Local Next.js build | Lint, TypeScript and optimized builds passed. With only the domain set, Home, Products and Company return 200. Contact remains absent and the sitemap has three entries. |
| Local domain and email build | All four intended pages returned 200 with the correct canonical and Open Graph URLs. Contact included the exact email link. The sitemap listed four pages. Draft policy routes and unknown paths returned 404. |
| Additional checks | A physical phone, screen reader and native 200% browser zoom still need a manual pass. The Phase 02 Lighthouse results were supplied by Opus. |

## Initial Cloudflare rehearsal before Phase 03

Codex tested a separate Ubuntu copy with Node 22.23.2, a clean npm install, OpenNext 1.21.2 and Wrangler 4.176.0. The first Linux build timed out downloading Urbanist. Switching the isolated copy to the two local variable fonts in [the brand kit](brand/urbanist/) resolved it. Both font files passed decompression checks and expose weights 100–900, with the correct upright and italic flags.

- OpenNext produced the Worker using the [configuration in the handoff](implementation-03.md). Wrangler's dry run measured 4781.69 KiB uncompressed and 978.10 KiB gzip plus 50 static files. No upload occurred.
- With both public build values set, the local Worker returned 200 for all four intended pages. Their canonical and Open Graph URLs matched the domain, the referenced local assets loaded, and the Contact link matched the owner-provided address. The sitemap contained precisely four entries. Robots and the standalone logo returned 200. Privacy, Terms and an unknown path returned 404.
- Phase 03 subsequently integrated the adapter, local fonts and social metadata into the shared application. The earlier rehearsal numbers above are historical. Neither run created a production Worker.

## Public infrastructure before cutover

- Public DNS shows Cloudflare nameservers and addresses for the apex and www. Both HTTPS requests returned **525**. [Cloudflare explains the origin TLS negotiation failure](https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-525/). The origin target and exact failure are unknown. Inspect existing zone records, Worker routes, redirects and host ownership before changing anything. Preserve current settings and avoid weakening SSL.
- Two public checks, including a direct query to a Cloudflare nameserver, returned no MX answer for `rwaq.app`. The mailbox was supplied by the owner. Inbound delivery is unverified. Check the intended mail provider and provision the provider's required records. [Cloudflare Email Routing](https://developers.cloudflare.com/email-routing/get-started/enable-email-routing/) is an option if forwarding is desired. Verify the destination independently and confirm receipt from outside the domain. No message was sent.
- The GitHub remote had no advertised branches at review. No code was pushed. Keep secrets, CLI login state, local settings and build output outside version control.

## Build profiles

| Profile | NEXT_PUBLIC_SITE_URL | NEXT_PUBLIC_COMPANY_CONTACT_EMAIL |
| --- | --- | --- |
| Public preview | Unset | Unset |
| Production without contact | https://rwaq.app | Unset |
| Production with verified delivery | https://rwaq.app | info@rwaq.app |

Set these public values at build time. Rebuild when either changes. The company inbox must not redirect booking enquiries away from product support. Keep draft policies unavailable until their content is reviewed.

## Launch sequence

The original first-launch plan follows. Phase 04 took advantage of existing proxied records and used narrowly scoped Worker routes in place of the proposed custom domain. For future deployments follow the [production report](handoffs/phase-04-production.md).

1. Review the local `phase-03` tag and confirm the target account and availability of the Worker name `rwaq-falak`. Choose the three-page profile unless inbound mail has been verified. Rebuild the chosen profile from the release revision and repeat its Worker checks before publication.
2. After publication approval, deploy the reviewed Worker version to a test endpoint first. Keep the test endpoint excluded from indexing. Check routing, asset MIME types, navigation, screenshots and 404 behavior. Record the version ID.
3. Export the affected Cloudflare records and rules. Confirm existing targets can be replaced. Attach the apex as a [Worker custom domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). Resolve any conflicting CNAME deliberately. Configure www to redirect permanently to the apex with the path and query preserved. Do not change Rwaq Meet or unrelated records.
4. Verify trusted HTTPS on both hosts, a single www redirect, correct deep links, CSS, fonts, canonical URLs, robots, sitemap and an actual HTTP 404. Confirm no test addresses or placeholder policy text. Record the final commit, Cloudflare deployment ID, domain state and verification time.
5. If cutover fails, restore the last verified Worker version. For a first release, use a tested temporary holding response or withdraw the new bindings and restore the recorded prior configuration. The prior 525 state is not a healthy fallback. Keep a copy of the recovery procedure outside the deployment.
