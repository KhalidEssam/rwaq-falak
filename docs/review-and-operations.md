# Rwaq Falak website review and operations

Working plan for the company website. The live Rwaq Meet product is outside the change scope.

## Responsibilities

| Role | Responsibility |
| --- | --- |
| Company owner | Confirm public company details, brand, contact route and release decisions. |
| Codex | Lead brand identity, logo, color, typography, design principles, UI design and style, art direction and guidelines. Own planning, architecture, implementation prompts, code and visual reviews, fix verification and launch readiness. |
| Gemini Neon and Opus 5.6 | Implement the approved direction, run checks, provide previews and fix issues. Flag proposed design changes for Codex review. Assign one implementer per change to avoid overlapping edits. |

## Local Git history

The local repository starts with an import of the existing Phase 01 work on `main`. The import groups the design, implementation and review evidence into separate commits. The dates record when the files entered Git. The annotated tag `phase-01` identifies the reviewed starting point for Phase 02.

1. Before a change, run `git status --short --branch` and record the starting commit with `git rev-parse --short HEAD`. Keep unrelated edits separate.
2. Commit each coherent change after checking it. Stage intended paths explicitly, review `git diff --cached`, and use descriptive subjects such as `fix(nav): keep keyboard focus inside the mobile menu`.
3. In the handoff, record the implementation commit IDs, checks and limitations. Commit the report and curated screenshots separately. After review, tag the milestone with its phase number.
4. Use `git log --graph --decorate --oneline --all` to inspect history and `git diff --stat phase-01..HEAD` to compare committed work against the first milestone. Keep the repository local unless the owner requests a remote.

## Review cycle

1. Start each change with a short objective, the allowed scope, acceptance checks and any unresolved content.
2. Return the changed files or commit, preview instructions, checks run with results, relevant screenshots and known gaps. Identify any new external services or data collection.
3. Codex reviews the actual change and runs relevant checks independently where possible. Record each finding with a file and line or URL, reproduction steps, expected and observed results, impact and a retest. Distinguish unverified behavior from a failed check.
4. Resolve release blockers before recommending launch. Retest the original failure and adjacent paths on the revised build. Record the reviewed revision and any accepted limitations.

## Acceptance checks

- [ ] Compare the implementation with the [brand guidelines and layouts](brand/guidelines.md) at 390 and 1440 CSS pixels. Check mark proportions, headline emphasis, spacing, button order, mobile navigation, and the transition into the product showcase. Document deviations and their reason.
- [ ] Verify the approved company logo and palette are used consistently. Keep Rwaq Meet branding intact within product imagery. Confirm the reference site's logos, copy, screenshots and source code are absent.

- [ ] Check all nine tool names, previous and next wrapping, keyboard focus, touch scrolling, reduced motion, narrow screen clipping, and a usable list with JavaScript off.
- [ ] Verify the five owner-confirmed providers against the [page plan](page-plan.md#cloud-partners). Check provider roles, mobile reading order, and absence of certification or endorsement claims.
- [ ] Test Home, Products, Company, the cloud section link, Contact when enabled, and a real missing URL. Verify unpublished destinations are absent from navigation and the sitemap.
- [ ] A first-time visitor can identify Rwaq Falak, what it builds, and who owns and operates Rwaq Meet without opening a menu.
- [ ] The product link reaches [Rwaq Meet](https://rwaq-meet.com/). Company enquiries and [product support](https://rwaq-meet.com/support) have distinct destinations.
- [ ] Published facts match owner-approved details. No sample event counts, testimonials, registration details or invented contact information appear as company claims.
- [ ] Review at 360, 768 and 1440 CSS pixels, with keyboard alone, at 200% zoom and with reduced motion. Check headings, text contrast, visible focus, navigation order and image alternatives.
- [ ] Repeat primary journeys in each supported language. Verify document language, reading direction, mixed-script names, URLs and switcher destinations.
- [ ] Record a clean install, lint, type check, relevant tests and production build. Review the production preview for broken links, missing assets, layout shifts and console errors.
- [ ] Check page titles, descriptions, social previews, canonical URLs, indexing settings, sitemap and the missing-page experience. Keep preview URLs out of public metadata.
- [ ] Inspect public files and browser requests for unintended personal data, credentials, trackers or dependencies on Rwaq Meet internals.

## Release and ongoing operation

| When | Check | Response |
| --- | --- | --- |
| Before release | Record production domain, host, release owner, candidate revision, last working deployment and rollback steps. For the first launch, document how to withdraw it. | Resolve missing deployment details with the operator. Keep company domain changes isolated from Rwaq Meet. |
| After release | Open the public site on mobile and desktop. Check HTTPS, redirects, language routes, product link, contact destination and indexing. | For a broken primary journey, restore the last working deployment or withdraw the first release. Repeat checks and record the incident. |
| Weekly | Check availability, broken outbound links and delivery to the designated company inbox. | Route issues to the responsible operator and record the fix. |
| Monthly or on a product change | Review product descriptions, public company details, dependencies, performance and domain renewal status. | Create a scoped change with evidence and repeat the review cycle. |

These are proposed operating procedures. Hosting, monitoring, recurring checks and inbox access have not been configured.
