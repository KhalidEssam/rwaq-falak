# Phase 02 · Website Completion, Design Refinement, Accessibility & QA

18 December 2026 · Completed from the Phase 01 workspace without rebuilding from scratch, replacing the approved brand identity, modifying `D:\BMC\business-mind`, or deploying the site. All Phase 01 evidence (`docs/handoffs/phase-01-gemini-neon.md` and `docs/handoffs/screenshots/phase-01/`) remains untouched.

---

## 1. Executive summary

Phase 02 completes the corporate website for **Rwaq Falak** across all approved standalone routes, resolves every Phase 01 Codex review finding (Fixes 01–06), adds automated browser regression and WCAG 2.2 AA accessibility coverage with Playwright and axe-core, and verifies the production build locally.

- **Completed work:** Refined the homepage hero spacing, bottom wash fade, and footer structure; fixed mobile navigation focus containment (`inert` + Tab/Shift+Tab cycling + scroll lock); fixed technology slider responsive slot sizing under classic scrollbars and rewrote slider state synchronization around DOM scroll position; narrowed operating-model copy to verified Rwaq Meet ownership/operations; implemented route-specific metadata and strict `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_COMPANY_CONTACT_EMAIL` validation; completed `/products`, `/company`, conditional `/contact`, gated `/privacy` and `/terms` editorial templates, and `app/not-found.tsx`; verified default and configured production profiles with automated Playwright + axe-core tests and Lighthouse audits; captured all 28 Phase 02 screenshots.
- **Verification summary:** `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`, default E2E suite (28 passed, 8 project-scoped skips, 0 failed), configured-environment E2E suite (1 passed, 0 failed), screenshot capture suite (1 passed), HTTP status verification across all 9 routes, lockfile `npm.cmd ci --ignore-scripts --dry-run` (exit 0), and Lighthouse audits across `/`, `/products`, and `/company` (Performance 98–99, Accessibility 100, Best Practices 100, SEO 63 solely due to intentional preview `noindex`).
- **Remaining limitations & launch readiness:** The website is technically ready for independent Codex review and staging preview, but **not ready for public production launch** until the company owner supplies the verified production domain, monitored corporate email address, reviewed Privacy Policy and Terms of Use text, approved Rwaq Meet product captures, and any Arabic localization content. Screen-reader testing on NVDA/VoiceOver and real-device touch swipes remain manual pre-launch checks.

---

## 2. Phase 01 review corrections

| Finding | Original problem | Correction | Verification | Status |
| --- | --- | --- | --- | --- |
| **Fix 01** (Codex Finding #1): Mobile menu keyboard focus escape | At 390px, tabbing past `Company` moved keyboard focus behind the blurred backdrop onto `Visit Rwaq Meet` while the menu stayed open. | Rewrote focus management in `components/layout/MobileMenu.tsx` and `components/layout/Header.tsx`: cycles `Tab`/`Shift+Tab` between the trigger and menu links, applies `inert` to `#main-content`, `#site-footer`, and `.skip-link` while open, locks `html` scroll with `scrollbar-gutter: stable`, restores focus on Escape/backdrop/toggle close, releases focus on link navigation, and cleans up on route change or resize to `>= 768px`. | Verified in `tests/e2e/mobile-menu.spec.ts` (mobile project), `mobile-menu-open.png`, and `mobile-menu-keyboard-focus.png`. | Resolved |
| **Fix 02** (Codex Finding #2): Technology slider responsive slot count | At 390px with a 15px classic scrollbar, the track measured ~231px and failed the 240px container query, showing 1 tool instead of 2. | Updated `components/home/Hero.module.css` container thresholds (`224px` → 2, `432px` → 3, `560px` → 4, `720px` → 5, `880px` → 6), tightened mobile control gap (`gap-1`), reduced item inline padding to `0.25rem`, and scaled `.tech-name` fluidly via `clamp(1.125rem, calc(100cqi / var(--slider-visible) * 0.155), var(--text-tech))` while keeping 44×44px controls. | Verified in `tests/e2e/technology-slider.spec.ts` across `desktop`, `mobile`, and `mobile-classic-scrollbar` (`scrollbarWidth > 0`, `--slider-visible === 2`, and `textWidth <= liWidth - 12` across all 9 viewport widths 320–1920px). | Resolved |
| **Fix 03** (Codex Finding #3): Technology slider synchronization | Native scrolling updated `activeIndex` without announcing visible ranges; resize/mid-animation pointer interactions could leave stale offsets or unsynchronized announcements. | Rewrote `components/home/TechnologySlider.tsx` around DOM `scrollLeft` as the source of truth: tracks `animRef` target for rapid clicks and reversals, settles native scroll via debounced `onScroll` + `scrollend`, re-aligns `scrollLeft` and clamps index on `ResizeObserver` without leaving stale offsets or `scrollSnapType: "none"`, emits one polite live-region update per settled change, supports RTL scroll/arrow polarity, and adds a zero-CLS `<noscript>` fallback in `Hero.tsx`. | Verified in `tests/e2e/technology-slider.spec.ts`: wraparound both ways, Enter/Space/Arrows, 5 rapid clicks, mid-animation reversal, mid-animation resize to 390px + subsequent click, `scrollTo` + horizontal wheel, single MutationObserver announcement count, reduced motion, scroll-snap restore, and `javaScriptEnabled: false`. | Resolved |
| **Fix 04** (Codex Finding #4): Unsupported corporate claims | Phase 01 operating-model text claimed all engineering is in-house, every product belongs to Rwaq Falak, everything stays under one roof, and daily support commitments. | Replaced `content/company.ts` operating pillars with shared `operatingPillars` using factual Rwaq Meet copy for Build, Own, and Operate and removed all unverified phrases (`in-house`, `Every product`, `under one roof`, `every day`). | Verified in `tests/e2e/content.spec.ts` across `/`, `/products`, and `/company`. | Resolved |
| **Fix 05**: Route-specific metadata and canonical URLs | Root layout set `alternates.canonical: "/"` globally and did not validate `NEXT_PUBLIC_SITE_URL` against localhost, preview domains, or `rwaq-meet.com`. | Added `lib/config-validation.ts` (`parseSiteUrl`) and `lib/metadata.ts` (`buildPageMetadata`); removed layout-level canonical; added explicit per-route metadata on `/`, `/products`, `/company`, `/contact`, `/privacy`, `/terms`, and `app/not-found.tsx`; updated `app/sitemap.ts` to reflect `routeAvailability` and omit `lastModified`. | Verified in `tests/unit/config-validation.spec.ts`, `tests/e2e/content.spec.ts` (unconfigured noindex / no canonical / empty sitemap), and `tests/configured/configured.spec.ts` (route-specific canonicals, `og:url`, indexable meta, sitemap entries). | Resolved |
| **Fix 06**: Contact availability and route consistency | `isCompanyContactAvailable` used `companyContactEmail || contactPageReady`, allowing a route flag alone to expose an incomplete `/contact` route or `mailto:null`. | Removed legacy `routes.*Ready` booleans in `content/site-config.ts`; derived `isCompanyContactAvailable` strictly from validated `parseContactEmail(process.env.NEXT_PUBLIC_COMPANY_CONTACT_EMAIL)` (which also rejects `rwaq-meet.com` addresses); routed all header/footer/CTA contact triggers to `/contact` only when valid, and returned `notFound()` from `/contact` otherwise. | Verified in `tests/unit/config-validation.spec.ts`, `tests/e2e/navigation.spec.ts` (absent links and `/contact` → 404 when unconfigured), and `tests/configured/configured.spec.ts` (`/contact` → 200, header/footer links present when configured). | Resolved |

---

## 3. Implemented pages

| Route | Status | Sections | Primary actions | Dependencies | Availability condition | HTTP response (unconfigured preview) |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | Refined | Header, Hero + Technology Slider + Orbital arcs, Rwaq Meet Product Showcase, Operating Model (Build/Own/Operate), Cloud Partners (`#cloud-partners`), Conditional ContactCTA, Footer | `Visit Rwaq Meet ↗`, `About us → /company`, `Explore the product → /products`, `Meet Rwaq Falak → /company` | None (static content; optional approved product media slot) | Always published | `200` |
| `/products` | Complete | ProductHero, ProductPresentation (`#how-it-works` atmospheric audience map + reusable `ProductMedia` slot), AttendeeJourney (`#attendees`), OrganizerOverview (`#organizers`), CommunityOverview (`#communities`), ProductTechnology, ProductCTA | `Visit Rwaq Meet ↗`, `Explore how it works → #how-it-works`, `See where our software runs → /#cloud-partners`, `Get product support ↗` | Optional approved Rwaq Meet captures (`ProductMediaAsset`) | Always published | `200` |
| `/company` | Complete | CompanyHero, CompanyOverview, CompanyOperatingModel (`#operating-model`), CompanyProduct, CompanyInfrastructure, Conditional ContactCTA (`Let's talk.`) | `Explore our products → /products`, `Explore Rwaq Meet → /products`, `Visit Rwaq Meet ↗`, `Our cloud partners → /#cloud-partners` | Optional corporate contact email for bottom CTA | Always published | `200` |
| `/contact` | Conditional (complete template) | PageHero, ContactDetails (selectable `mailto:` link + `CopyEmailButton` with clipboard fallback), ProductSupport | `mailto:` company email, `Copy email address`, `Get product support ↗` | Validated `NEXT_PUBLIC_COMPANY_CONTACT_EMAIL` | Published only when `isCompanyContactAvailable === true`; otherwise `notFound()` | `404` (`200` when configured) |
| `/privacy` | Template prepared | `PolicyPage` reading layout (eyebrow, title, `<time>` dates, intro, TOC, sections, contact note, related links) | In-page TOC anchors, external Rwaq Meet privacy link | Owner-reviewed policy content in `content/legal.ts` (`privacyPolicy`) | Unpublished until reviewed text supplied (dev preview only with `POLICY_TEMPLATE_PREVIEW=1`) | `404` |
| `/terms` | Template prepared | `PolicyPage` reading layout | In-page TOC anchors, external Rwaq Meet terms link | Owner-reviewed terms content in `content/legal.ts` (`termsOfUse`) | Unpublished until reviewed text supplied (dev preview only with `POLICY_TEMPLATE_PREVIEW=1`) | `404` |
| Unknown routes (`app/not-found.tsx`) | Complete | Shared Header & Footer, 40px arch mark, static orbital arc, `404` eyebrow, centered heading, explanation, recovery buttons | `Back to home → /`, `Explore products → /products` | None | Rendered for unknown or gated routes | `404` |
| `/robots.txt` | Complete | Dynamic `MetadataRoute.Robots` | — | `NEXT_PUBLIC_SITE_URL` | Always served (`Disallow: /` until configured) | `200` |
| `/sitemap.xml` | Complete | Dynamic `MetadataRoute.Sitemap` | — | `NEXT_PUBLIC_SITE_URL` + `routeAvailability` | Empty when unconfigured; lists only available routes when configured | `200` |

---

## 4. Architecture

- **Reused Phase 01 components:** `BrandLogo`, `OrbitalArtwork`, `Container`, `Button`, `SectionHeading`, `CloudPartners`, `Header`, `MobileMenu`, `Footer`, `Hero`, `ProductShowcase`, `OperatingModel`, `ContactCTA`.
- **New shared & page components:**
  - Shared UI: `components/ui/PageHero.tsx` (+ `PageHero.module.css`), `components/ui/TextLink.tsx`, `components/products/ProductMedia.tsx`.
  - Products: `components/products/ProductHero.tsx`, `ProductPresentation.tsx`, `AttendeeJourney.tsx`, `OrganizerOverview.tsx`, `CommunityOverview.tsx`, `ProductTechnology.tsx`, `ProductCTA.tsx`.
  - Company: `components/company/CompanyHero.tsx`, `CompanyOverview.tsx`, `CompanyOperatingModel.tsx`, `CompanyProduct.tsx`, `CompanyInfrastructure.tsx`.
  - Contact: `components/contact/ContactDetails.tsx`, `CopyEmailButton.tsx`, `ProductSupport.tsx`.
  - Legal template: `components/legal/PolicyPage.tsx`.
- **Refactored components:** `Header.tsx`, `MobileMenu.tsx`, `Footer.tsx`, `TechnologySlider.tsx`, `Hero.tsx`, `Hero.module.css`, `ProductShowcase.tsx`, `OperatingModel.tsx`, `ContactCTA.tsx`, `OrbitalArtwork.tsx` (added `page` variant), `Button.tsx` (added screen-reader new-tab announcement), `SectionHeading.tsx` (added optional `level`).
- **Server vs. Client component boundaries:** Only **4** components carry `"use client"`:
  1. `components/layout/Header.tsx` (pathname active state, scroll blur border, menu state)
  2. `components/layout/MobileMenu.tsx` (focus containment, `inert`, scroll lock, Escape handling)
  3. `components/home/TechnologySlider.tsx` (interactive slider, ResizeObserver, rAF scroll, live region)
  4. `components/contact/CopyEmailButton.tsx` (clipboard copy button + polite status announcement)
  All page routes and all remaining UI/content sections are React Server Components.
- **Content & configuration:** Separated cleanly across `lib/config-validation.ts`, `content/site-config.ts`, `content/navigation.ts`, `content/company.ts`, `content/products.ts`, `content/contact.ts`, `content/legal.ts`, `content/legal-fixture.ts`, `content/technologies.ts`, and `content/cloud-providers.ts`.
- **Styling architecture:** Preserved `styles/tokens.css` + `app/globals.css` (Tailwind CSS v4 `@theme inline`) + scoped CSS Modules (`Hero.module.css`, `PageHero.module.css`). Added logical spacing utilities (`ps`, `pe`, `start`, `end`, `inset-inline-*`), `--header-height` responsive token (`4.75rem` → `6rem`), `--text-page-hero`, `--text-h3`, and `scrollbar-gutter: stable`.
- **Metadata generation:** Centralized in `lib/metadata.ts` (`buildPageMetadata`) so every route emits unique title, description, full Open Graph object, `summary` Twitter card, route-specific `canonical` and `og:url` when `productionUrl` is configured, and `noindex, nofollow` whenever unconfigured or unpublished.

---

## 5. Changed files

### Modified files
- `.gitignore` — ignored `.next-configured/`.
- `app/globals.css` — added `scrollbar-gutter: stable` on `html` and `.page-hero-heading`.
- `app/layout.tsx` — removed root-level `canonical: "/"`, used `isIndexable`, switched Twitter card to `summary`, added `tabIndex={-1}` on `#main-content`.
- `app/page.tsx` — added explicit `buildPageMetadata` for `/`.
- `app/sitemap.ts` — switched to `routeAvailability` and omitted `lastModified`.
- `components/brand/OrbitalArtwork.tsx` — added static `page` variant for inner heroes and 404.
- `components/home/ContactCTA.tsx` — gated strictly on `isCompanyContactAvailable`, always targets `/contact`, accepts optional `eyebrow`, `heading`, `description`, `showSupportLink`, uses `TextLink`.
- `components/home/Hero.module.css` — added bottom fade masks on washes and orbital artwork; updated slider container query thresholds (`224px`–`880px`) and fluid slot-based `.tech-name` scaling.
- `components/home/Hero.tsx` — tightened desktop bottom spacing (`md:pb-10`), refined mobile CTA width (`max-w-[200px]`) and mobile lead measure (`max-w-[20rem]`), added bottom orbit fade wrapper and `<noscript>` slider fallback styles.
- `components/home/OperatingModel.tsx` — reused `TextLink` and updated factual pillar copy.
- `components/home/ProductShowcase.tsx` — reused `ProductMedia` component and enabled `/products` secondary CTA.
- `components/home/TechnologySlider.tsx` — rewrote synchronization model, added `tabIndex={0}` on track, `data-slider-*` hooks, `scrollend` + debounced native scroll settlement, ResizeObserver re-alignment, RTL polarity support, and `aria-labelledby` region semantics.
- `components/layout/Footer.tsx` — added `#site-footer`, removed duplicated support prompt and redundant bottom company label, enforced `min-h-[44px]` link targets, added sr-only new-tab notices and conditional legal links bar.
- `components/layout/Header.tsx` — wired route-change and desktop-resize menu cleanup, `restoreFocusRef`, `h-[44px]` desktop nav targets, and direct `/products` & `/company` links.
- `components/layout/MobileMenu.tsx` — implemented Tab/Shift+Tab cycle with trigger, `inert` on `#main-content`/`#site-footer`/`.skip-link`, `html` scroll lock, `--header-height` positioning, and removed redundant `role="region"`.
- `components/ui/Button.tsx` — added `<span className="sr-only"> (opens in a new tab)</span>` for external actions.
- `components/ui/SectionHeading.tsx` — added optional `level?: 2 | 3`.
- `content/company.ts` — extracted factual `operatingPillars`, updated homepage links to `/products` and `/company`, added `companyPageCopy`.
- `content/navigation.ts` — removed `/#products` and `/#company` fallbacks, split footer links into `footerSiteLinks`, `footerProductLinks`, `footerLegalLinks`, gated contact solely on `routeAvailability.contact`.
- `content/site-config.ts` — wired `parseSiteUrl` and `parseContactEmail`, derived `isCompanyContactAvailable`, `isIndexable`, and `routeAvailability`.
- `eslint.config.mjs` — ignored `.next-configured/**`, `playwright-report/**`, `test-results/**`.
- `next.config.ts` — supported `distDir: process.env.NEXT_DIST_DIR || ".next"` for isolated configured-profile tests.
- `package.json` & `package-lock.json` — added `@playwright/test` (`1.66.1`), `@axe-core/playwright` (`4.14.1`), and `test:e2e`, `test:e2e:configured`, `screenshots` scripts.
- `styles/tokens.css` — added `--text-page-hero`, `--text-h3`, and responsive `--header-height` (`4.75rem` / `6rem`).
- `tsconfig.json` — excluded `.next`, `.next-configured`, `playwright-report`, `test-results`.

### Created files
- `lib/config-validation.ts`, `lib/metadata.ts`
- `content/products.ts`, `content/contact.ts`, `content/legal.ts`, `content/legal-fixture.ts`
- `components/ui/PageHero.tsx`, `components/ui/PageHero.module.css`, `components/ui/TextLink.tsx`
- `components/products/ProductMedia.tsx`, `ProductHero.tsx`, `ProductPresentation.tsx`, `AttendeeJourney.tsx`, `OrganizerOverview.tsx`, `CommunityOverview.tsx`, `ProductTechnology.tsx`, `ProductCTA.tsx`
- `components/company/CompanyHero.tsx`, `CompanyOverview.tsx`, `CompanyOperatingModel.tsx`, `CompanyProduct.tsx`, `CompanyInfrastructure.tsx`
- `components/contact/ContactDetails.tsx`, `CopyEmailButton.tsx`, `ProductSupport.tsx`
- `components/legal/PolicyPage.tsx`
- `app/products/page.tsx`, `app/company/page.tsx`, `app/contact/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `app/not-found.tsx`
- `playwright.config.ts`, `playwright.configured.config.ts`
- `tests/unit/config-validation.spec.ts`, `tests/e2e/navigation.spec.ts`, `tests/e2e/mobile-menu.spec.ts`, `tests/e2e/technology-slider.spec.ts`, `tests/e2e/content.spec.ts`, `tests/e2e/responsive.spec.ts`, `tests/e2e/accessibility.spec.ts`, `tests/configured/configured.spec.ts`, `tests/screenshots/capture.spec.ts`
- `docs/handoffs/screenshots/phase-02/*.png` (28 screenshots)
- `docs/handoffs/phase-02-opus-5-6.md`

---

## 6. Design compliance

Checked rendered desktop (`1440px`), tablet (`768px`), and mobile (`390px`) screenshots against `docs/brand/guidelines.md`, `docs/brand/home-desktop.png`, `docs/brand/home-mobile.png`, `docs/brand/cloud-partners.png`, and live desktop/mobile captures of `https://openship.io/`.

- **Preserved brand rules:** Approved vector logo (`falak-lockup.svg` / `falak-mark.svg`) with intact proportions and `dir="ltr"`; approved palette (`#FFFFFF`, `#191824`, `#565463`, `#716B80`, `#5943B2`, `#888593`, `#E9E3FA`, `#FBE2CD`); Urbanist upright + true italic contrast; static orbital arcs; hairline-ruled editorial layouts without card grids, dark mode, neon gradients, or copied OpenShip assets.
- **Intentional refinements & deviations:**
  1. **Slider font scaling at 390px:** `.tech-name` scales fluidly between `18px` (`1.125rem`) and `25px` (`--text-tech`) based on container slot width so two tools remain visible and unclipped even with a 15px classic scrollbar (`~239px` track), rather than a fixed `21px` that would clip `React Native` / `Tailwind CSS`.
  2. **Start-aligned inner heroes (`PageHero`):** `/products`, `/company`, and `/contact` use a start-aligned, slightly smaller display headline (`clamp(2.5rem, 1.9rem + 3vw, 4.5rem)`) with a restrained inline-end orbital motif to distinguish inner routes from the centered homepage hero.
  3. **Hero vertical rhythm & wash fade:** Reduced hero desktop bottom padding (`md:pb-[92px]` → `md:pb-10`) to match the ~70px button-to-eyebrow rhythm in `docs/brand/home-desktop.png`, and added vertical linear masks on the Apricot/Lilac washes and hero orbital arcs so they fade smoothly into white rather than ending on a hard horizontal edge.
  4. **Editorial product presentation stage:** Because approved Rwaq Meet product captures are not yet supplied, `/products` renders an atmospheric three-audience map linking to `#attendees`, `#organizers`, and `#communities` without fake UI mockups or empty frames; `ProductMedia` is wired and ready to render captures once supplied.
  5. **Twitter card type:** Changed `twitter.card` from `summary_large_image` to `summary` because no branded OG image exists yet.

---

## 7. Responsive testing

Verified programmatically in `tests/e2e/responsive.spec.ts` (with `body { overflow-x: visible }` temporarily forced during measurement so `overflow-x: clip` cannot hide defects) and `tests/e2e/technology-slider.spec.ts` across all 9 required widths:

| Viewport | `/` | `/products` | `/company` | 404 | Slider visible slots | Overflow / H1 clip / Target < 44px |
| --- | --- | --- | --- | --- | --- | --- |
| `320px` | Pass | Pass | Pass | Pass | 1 | None |
| `360px` | Pass | Pass | Pass | Pass | 1 | None |
| `390px` (overlay) | Pass | Pass | Pass | Pass | 2 | None |
| `390px` (classic scrollbar) | Pass | — | — | — | 2 (`scrollbarWidth > 0`) | None |
| `430px` | Pass | Pass | Pass | Pass | 2 | None |
| `768px` | Pass | Pass | Pass | Pass | 4 | None (no header collision) |
| `1024px` | Pass | Pass | Pass | Pass | 5 | None (no header collision) |
| `1280px` | Pass | Pass | Pass | Pass | 6 | None (no header collision) |
| `1440px` | Pass | Pass | Pass | Pass | 6 | None (no header collision) |
| `1920px` | Pass | Pass | Pass | Pass | 6 | None (no header collision) |

- **200% zoom note:** CSS layout reflow at 200% zoom on 1440px/1280px viewports corresponds to 720px/640px CSS viewports (covered between the 430px and 768px responsive checks and fluid typography tokens). Direct browser-level 200% zoom inspection with OS font scaling was not performed separately and is noted for manual QA.

---

## 8. Accessibility testing

- **Automated WCAG 2.2 AA audit (`@axe-core/playwright`):** Ran `AxeBuilder` with tags `wcag2a`, `wcag2aa`, `wcag21aa`, `wcag22aa` across `/`, `/products`, `/company`, and `/this-page-does-not-exist` in both `desktop` and `mobile` projects — **0 violations**.
- **Lighthouse Accessibility:** Scored **100** across all 6 audits (`/`, `/products`, `/company` on both mobile and desktop).
- **Keyboard & focus management:** Verified skip-to-content link moves focus to `#main-content` (`tabIndex={-1}`), visible 3px Iris focus ring (`desktop-keyboard-focus.png`, `mobile-menu-keyboard-focus.png`), full mobile menu keyboard containment (`Tab`, `Shift+Tab`, `Escape`, `inert` background, focus return, resize cleanup), and slider keyboard controls (`Enter`, `Space`, `ArrowLeft`, `ArrowRight`, focusable `tabIndex={0}` track).
- **Slider live region & reduced motion:** Verified exactly 1 polite live-region update per settled navigation action (including rapid clicks and native scroll), immediate transitions under `prefers-reduced-motion: reduce`, and all 9 tools readable with JavaScript disabled (`javaScriptEnabled: false`).
- **External links & decorative art:** External links announce `(opens in a new tab)` via `sr-only`; decorative SVGs and orbital artwork carry `aria-hidden="true"`.
- **Untested manually:** Live assistive-technology screen-reader verification (NVDA, VoiceOver, TalkBack) and physical mobile touch swipe testing have not been run in this environment; full WCAG conformance is not claimed from automated checks alone.

---

## 9. Automated tests

### Test files & coverage
1. `tests/unit/config-validation.spec.ts` (4 tests) — `parseSiteUrl` and `parseContactEmail` allow/reject matrices.
2. `tests/e2e/navigation.spec.ts` (5 tests × desktop & mobile) — HTTP 200 + single H1 + 0 console/hydration errors; logo home link + `aria-current="page"`; every internal link HTTP 200 + valid hash targets + external domain check + absent contact links; `/contact`, `/privacy`, `/terms`, unknown URL → HTTP 404; browser back/forward + `/#cloud-partners` sticky-header clearance.
3. `tests/e2e/mobile-menu.spec.ts` (1 comprehensive test, mobile only) — keyboard open, initial focus, `inert`, scroll lock, Tab/Shift+Tab cycling, Escape focus return, link navigation close, resize to desktop cleanup.
4. `tests/e2e/technology-slider.spec.ts` (4 tests across desktop, mobile, and classic-scrollbar) — 9 tools in exact order + responsive slot counts (including classic scrollbar width > 0); 9-viewport unclipped slot-width sweep; full state-machine test (buttons, wraparound, Enter/Space/Arrows, single live-region mutation, rapid 5 clicks, scroll-snap restore, mid-animation reversal, native `scrollTo` + wheel, reduced motion, mid-animation resize to 390px + subsequent click); JavaScript-disabled usability.
5. `tests/e2e/content.spec.ts` (2 tests × desktop & mobile) — ownership statements, 5 cloud providers + roles, absence of unverified claims, titles, preview `noindex` + no canonical, `robots.txt` `Disallow: /`, empty `sitemap.xml`.
6. `tests/e2e/responsive.spec.ts` (1 test, desktop project sweeping 9 widths × 4 routes) — overflow with `overflow-x: visible`, H1 clipping, header non-collision, `>= 44px` control targets.
7. `tests/e2e/accessibility.spec.ts` (1 test × desktop & mobile) — axe-core WCAG 2.2 AA scan across 4 routes, landmarks, skip link.
8. `tests/configured/configured.spec.ts` (1 test) — configured `NEXT_PUBLIC_SITE_URL` + `NEXT_PUBLIC_COMPANY_CONTACT_EMAIL`: `/contact` 200 + mailto + copy button, header/footer contact links, route-specific canonicals & `og:url`, indexable robots meta, `robots.txt` Allow + Sitemap, `sitemap.xml` URLs, `/privacy` & `/terms` remain 404.
9. `tests/screenshots/capture.spec.ts` (1 test) — deterministic generation of all 28 Phase 02 PNG screenshots.

### Commands & actual results
- `npm.cmd run test:e2e` (against local production server on `127.0.0.1:3187`): **28 passed, 0 failed, 8 skipped** (the 8 skips are intentional single-project guards so cross-viewport sweeps and mobile-only menu tests do not duplicate across unrelated projects).
- `npm.cmd run test:e2e:configured` (against `.next-configured` on `127.0.0.1:3188`): **1 passed, 0 failed**.
- `npm.cmd run screenshots`: **1 passed, 0 failed**.
- **Untested behavior:** Real physical-device touch momentum swiping on iOS Safari / Android Chrome, live screen readers, and `POLICY_TEMPLATE_PREVIEW=1` dev preview rendering (verified via TypeScript/build compilation).

---

## 10. Performance

### Lighthouse measurements (Lighthouse 12.8.2, installed Chrome headless, local `next start`)

| Route | Preset | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Mobile | **98** | **100** | **100** | 63* | 1.4s | 2.2s | 40ms | 0.001 |
| `/` | Desktop | **99** | **100** | **100** | 63* | 1.4s | 1.8s | 50ms | 0.001 |
| `/products` | Mobile | **99** | **100** | **100** | 63* | 1.4s | 1.8s | 30ms | 0 |
| `/products` | Desktop | **99** | **100** | **100** | 63* | 1.4s | 2.2s | 40ms | 0 |
| `/company` | Mobile | **99** | **100** | **100** | 63* | 1.4s | 1.8s | 40ms | 0.039 |
| `/company` | Desktop | **99** | **100** | **100** | 63* | 1.4s | 1.8s | 10ms | 0.039 |

\* *Inspection of the Lighthouse JSON confirmed every SEO audit passed (`score: 1`) except `is-crawlable` ("Page is blocked from indexing"), which is intentionally triggered by preview `noindex, nofollow` and `robots.txt` `Disallow: /` while `NEXT_PUBLIC_SITE_URL` is unset.*

### Production build output (`npm.cmd run build`)

```text
Route (app)                                 Size  First Load JS
┌ ○ /                                    3.28 kB         115 kB
├ ○ /_not-found                            131 B         103 kB
├ ○ /company                               226 B         112 kB
├ ○ /contact                             2.88 kB         109 kB
├ ○ /icon.svg                                0 B            0 B
├ ○ /privacy                               165 B         106 kB
├ ○ /products                              226 B         112 kB
├ ○ /robots.txt                            131 B         103 kB
├ ○ /sitemap.xml                           131 B         103 kB
└ ○ /terms                                 165 B         106 kB
+ First Load JS shared by all             103 kB
  ├ chunks/255-7494a9ede854e6b1.js       46.6 kB
  ├ chunks/4bd1b696-c023c6e3521b1417.js  54.2 kB
  └ other shared chunks (total)          2.01 kB
```

- **Bundle & layout observations:** All 12 routes prerender statically (`○`). Route-specific client JS for `/products` and `/company` is only `226 B` each (server-rendered pages sharing the layout shell). Homepage page JS dropped from `7.54 kB` in Phase 01 to `3.28 kB`. CLS is `0` on `/products`, `0.001` on `/`, and `0.039` on `/company` (well under the `0.1` Good threshold). Zero third-party scripts or runtime network requests.

---

## 11. SEO

- **Titles:**
  - `/` → `Rwaq Falak — We Build and Operate Software Products`
  - `/products` → `Products — Rwaq Falak`
  - `/company` → `Company — Rwaq Falak`
  - `/contact` → `Contact — Rwaq Falak`
  - `/privacy` → `Privacy Policy — Rwaq Falak`
  - `/terms` → `Terms of Use — Rwaq Falak`
  - `404` → `Page not found — Rwaq Falak`
- **Canonical & Open Graph behavior:** Omitted entirely when `NEXT_PUBLIC_SITE_URL` is unset. When configured with a valid bare HTTPS company origin, `buildPageMetadata` emits route-specific `<link rel="canonical">` and `og:url` for each route (never inheriting `/` on inner pages).
- **Sitemap & Robots:** When unconfigured, `/robots.txt` serves `Disallow: /` and `/sitemap.xml` serves an empty urlset. When configured, `/robots.txt` serves `Allow: /` + `Sitemap:` and `/sitemap.xml` emits only available routes (`/`, `/products`, `/company`, plus `/contact`, `/privacy`, `/terms` only when enabled).
- **URL validation:** `parseSiteUrl` rejects `http:`, `localhost`, `*.localhost`, `*.local`, IPv4/IPv6 loopback literals, `*.vercel.app` preview hosts, non-root paths/queries/hashes, and `rwaq-meet.com` (including subdomains).

---

## 12. Dependencies

| Package | Change | Exact version | Justification |
| --- | --- | --- | --- |
| `@playwright/test` | Added (`devDependencies`) | `1.66.1` | Automated cross-viewport browser regression, keyboard focus, slider synchronization, configured-profile, and screenshot testing using locally installed Chrome (`channel: "chrome"`). |
| `@axe-core/playwright` | Added (`devDependencies`) | `4.14.1` | Automated WCAG 2.2 AA accessibility auditing integrated into Playwright tests. |

- No runtime dependencies were added, removed, or upgraded (`next@15.5.31`, `react@19.3.1`, `react-dom@19.3.1`, `tailwindcss@4.3.5`, `lucide-react@0.511.0`, `typescript@5.9.3`, `eslint@9.39.5` unchanged).
- Verified lockfile consistency in an isolated temp folder with `npm.cmd ci --ignore-scripts --dry-run` (exited 0).

---

## 13. Outstanding owner inputs

1. **Verified company production domain** (`NEXT_PUBLIC_SITE_URL`) — required before enabling public indexing, canonicals, and sitemap entries (must not be `rwaq-meet.com`).
2. **Verified monitored corporate email** (`NEXT_PUBLIC_COMPANY_CONTACT_EMAIL`) — required before enabling `/contact`, header `Get in touch`, footer `Contact`, and inline `ContactCTA` (must not be a `rwaq-meet.com` product support inbox).
3. **Approved Rwaq Meet product screenshots** — desktop and mobile captures (free of personal data, account info, or active QR codes) to pass into `ProductMedia` on `/` and `/products`.
4. **Owner-reviewed Privacy Policy copy** — to populate `privacyPolicy` in `content/legal.ts` and publish `/privacy`.
5. **Owner-reviewed Terms of Use copy** — to populate `termsOfUse` in `content/legal.ts` and publish `/terms`.
6. **Final Arabic naming, copy, and localization scope** — including Alexandria typography verification and bilingual routing before adding any language switcher.
7. **Branded Open Graph / social sharing image** — once supplied, `twitter.card` can be upgraded back to `summary_large_image` with `openGraph.images`.

---

## 14. Known issues

- **Low (tooling/environment):** Inside restricted Windows sandboxes where `taskkill` cannot terminate child processes, Playwright's built-in `webServer` teardown can hang after tests pass. Setting `PW_EXTERNAL_SERVER=1` while starting/stopping `next start` externally avoids the issue; normal developer terminals with `webServer` work without extra flags.
- **Low (verification scope):** Manual testing with screen readers (NVDA/VoiceOver), real physical-device touch swipes, and browser-level 200% zoom with OS text scaling has not been performed yet.
- **Info (preview SEO score):** Lighthouse SEO scores `63` on unconfigured previews solely because `noindex, nofollow` and `Disallow: /` intentionally prevent preview indexing.

---

## 15. Local development instructions

```powershell
# 1. Install dependencies from lockfile
npm.cmd ci

# 2. Start local development server
npm.cmd run dev

# 3. Run ESLint
npm.cmd run lint

# 4. Run TypeScript type checks
npm.cmd run typecheck

# 5. Create production build
npm.cmd run build

# 6. Run automated Playwright + axe-core suite (requires fresh build + Chrome installed)
npm.cmd run test:e2e

# 7. Run configured-environment Playwright verification (then rebuild default .next afterwards)
npm.cmd run test:e2e:configured
npm.cmd run build

# 8. Capture Phase 02 screenshots
npm.cmd run screenshots

# 9. Start local production preview
npm.cmd start -- -H 127.0.0.1 -p 3186
```

---

## 16. Screenshot index

All 28 screenshots saved under `docs/handoffs/screenshots/phase-02/`:

### Homepage
- [home-desktop-1440.png](screenshots/phase-02/home-desktop-1440.png)
- [home-mobile-390.png](screenshots/phase-02/home-mobile-390.png)
- [home-tablet-768.png](screenshots/phase-02/home-tablet-768.png)
- [hero-desktop-1440.png](screenshots/phase-02/hero-desktop-1440.png)
- [hero-mobile-390.png](screenshots/phase-02/hero-mobile-390.png)
- [technology-slider-initial.png](screenshots/phase-02/technology-slider-initial.png)
- [technology-slider-advanced.png](screenshots/phase-02/technology-slider-advanced.png)
- [technology-slider-mobile.png](screenshots/phase-02/technology-slider-mobile.png)
- [product-showcase.png](screenshots/phase-02/product-showcase.png)
- [operating-model.png](screenshots/phase-02/operating-model.png)
- [cloud-partners-desktop.png](screenshots/phase-02/cloud-partners-desktop.png)
- [cloud-partners-mobile.png](screenshots/phase-02/cloud-partners-mobile.png)
- [footer-desktop.png](screenshots/phase-02/footer-desktop.png)
- [footer-mobile.png](screenshots/phase-02/footer-mobile.png)

### Products
- [products-desktop-1440.png](screenshots/phase-02/products-desktop-1440.png)
- [products-mobile-390.png](screenshots/phase-02/products-mobile-390.png)
- [products-tablet-768.png](screenshots/phase-02/products-tablet-768.png)
- [products-attendee-journey.png](screenshots/phase-02/products-attendee-journey.png)
- [products-organizers.png](screenshots/phase-02/products-organizers.png)

### Company
- [company-desktop-1440.png](screenshots/phase-02/company-desktop-1440.png)
- [company-mobile-390.png](screenshots/phase-02/company-mobile-390.png)
- [company-tablet-768.png](screenshots/phase-02/company-tablet-768.png)
- [company-operating-model.png](screenshots/phase-02/company-operating-model.png)

### Navigation and accessibility
- [mobile-menu-open.png](screenshots/phase-02/mobile-menu-open.png)
- [mobile-menu-keyboard-focus.png](screenshots/phase-02/mobile-menu-keyboard-focus.png)
- [desktop-keyboard-focus.png](screenshots/phase-02/desktop-keyboard-focus.png)
- [custom-404-desktop.png](screenshots/phase-02/custom-404-desktop.png)
- [custom-404-mobile.png](screenshots/phase-02/custom-404-mobile.png)

*(Conditional `/contact` screenshot omitted as no verified corporate inbox is configured yet.)*

---

## 17. Recommendations for Codex

- **Brand & visual review:** Review the start-aligned `PageHero` composition, the atmospheric audience map on `/products`, the vertical numbered operating model on `/company`, and the fluid slider typography (`18–21px`) at 390px with classic scrollbars.
- **Design asset creation:** Prepare a branded 1200×630 Open Graph social preview image for Rwaq Falak so `twitter.card` can be upgraded from `summary` to `summary_large_image` prior to launch.
- **Content & legal approval:** Confirm the final operating-model practice lines on `/company` and obtain owner sign-off on Privacy Policy and Terms of Use copy before populating `content/legal.ts`.
- **Owner confirmation:** Collect the verified production domain (`NEXT_PUBLIC_SITE_URL`), monitored corporate inbox (`NEXT_PUBLIC_COMPANY_CONTACT_EMAIL`), and approved desktop/mobile Rwaq Meet captures.
- **Launch preparation:** Run a final manual NVDA/VoiceOver screen-reader pass, physical mobile touch-swipe check on the technology slider, and browser 200% zoom pass on the release candidate once production environment variables are populated.
