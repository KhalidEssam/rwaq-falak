# Phase 03 · Cloudflare Workers packaging

**Implementation prompt for Opus 5.6** — Continue from the existing Phase 02 site. Keep the approved design. Deliver a reviewed local Worker package and evidence for Codex. Do not deploy, push, create cloud resources, change DNS or send email.

## Inputs

Read [the Phase 02 handoff](handoffs/phase-02-opus-5-6.md), [brand guidelines](brand/guidelines.md), [page plan](page-plan.md), [review checklist](review-and-operations.md) and [release review](release-rwaq-app.md). Inspect the current package lock, next.config.ts, app/layout.tsx, lib/metadata.ts, lib/config-validation.ts, content/site-config.ts, robots, sitemap and Playwright profiles. Use the owner's confirmed domain `https://rwaq.app` and contact `info@rwaq.app`. Keep the product at https://rwaq-meet.com/ separate.

## Integration

1. Record the starting commit and preserve unrelated work. Use a Linux environment for the Worker build. With npm install the reviewed adapter `@opennextjs/cloudflare@1.21.2` and development dependency `wrangler@4.176.0`, pin exact versions and commit the lockfile. Keep Next.js 15.5.31 unless a verified compatibility or security requirement calls for a change. Consult [OpenNext](https://opennext.js.org/cloudflare/get-started) and [Cloudflare's Next.js guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/).
2. Create `open-next.config.ts` with `defineCloudflareConfig()` from `@opennextjs/cloudflare`. Preserve the default Next.js Node runtime and local development behavior. Keep Next's normal output directory for OpenNext. Do not carry over the separate configured Playwright build directory. Keep the normal Next build and start scripts.
3. Create `wrangler.jsonc` with the following starting configuration. Verify the Worker name is available before any future deployment. Keep DNS bindings outside this change.

```json
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "rwaq-falak",
  "main": ".open-next/worker.js",
  "compatibility_date": "2026-06-01",
  "compatibility_flags": ["nodejs_compat", "global_fetch_strictly_public"],
  "assets": { "directory": ".open-next/assets", "binding": "ASSETS" },
  "services": [{ "binding": "WORKER_SELF_REFERENCE", "service": "rwaq-falak" }]
}
```

4. Add scripts for `opennextjs-cloudflare build`, `opennextjs-cloudflare preview` and `wrangler deploy --dry-run`. Ignore `.open-next/`, `.wrangler/`, `.dev.vars*` and any generated local bundles. Keep authentication and configuration secrets out of Git. Do not add unneeded databases, storage or paid services.
5. Prepare a commented example for the two public build variables. Unset `NEXT_PUBLIC_SITE_URL` in public previews so crawling remains disabled. A configured production build must receive it before compiling. Keep the email unset on the live build until the owner has a deliverable inbox. Verify both profiles independently. Ensure `/privacy` and `/terms` stay hidden until approved content is supplied.
6. Use the supplied [1200 × 630 social image](brand/rwaq-falak-social.png) as a local public asset. Connect Open Graph and Twitter image metadata across all published routes through the shared metadata builder. Use the large image card and descriptive alt text. Ensure no preview host or localhost appears in production metadata. Confirm the image URL serves PNG bytes successfully.
7. Remove the external font download from the build. Use `next/font/local` with the supplied [regular](brand/urbanist/urbanist-latin.woff2) and [italic](brand/urbanist/urbanist-latin-italic.woff2) Urbanist Latin files at weights 100–900. Preserve the current CSS variable, display setting and true italic styles. Ship the [SIL Open Font License](brand/urbanist/OFL.txt) with them. Check the full English character set and repeat the visual tests. Keep Arabic font selection separate.

## Verification and handoff

- Run clean install, lint, typecheck, production build, the existing preview and configured tests, then the OpenNext build and Wrangler dry run. The configured test currently uses example.com fixtures. Preserve that isolated test and add a separate check for the real domain profile.
- Test the local Worker with and without the contact inbox. Assert correct HTTP statuses, working internal anchors, local asset responses, page-specific canonical and social URLs, indexing rules, sitemap membership and copyable email. Verify browser back/forward navigation, mobile keyboard focus and slider wrap. Check direct deep links and an unknown path through the Worker.
- Keep the existing English product presentation until approved screenshots are available. Avoid adding sample company policies. Preserve Phase 01 and 02 evidence.
- Commit packaging, metadata and verification changes in logical groups. Write `docs/handoffs/phase-03-workers.md` with the implementation commit IDs, exact reproduction commands, Worker bundle sizes, results, issues and rollback notes. Include desktop and mobile Contact screenshots from the configured local profile. Hand the package to Codex for review before any publication.
