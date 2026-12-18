# Phase 01 · Gemini Neon implementation and Codex review

18 December 2026 · Reconstructed by Codex after the interrupted Gemini session. The original error message did not identify the request that returned 404. This report records the local evidence and independent checks. No application source was changed in this review.

**Decision** — Continue from this workspace in Phase 02. Correct the mobile navigation and verify the remaining checks before release. No need to regenerate the homepage.

## What survived

The Next.js App Router homepage, package lock, installed dependencies, production build and [11 screenshots](screenshots/phase-01/) are present. No Git history was available in this folder to reconstruct an exact diff. Reviewed build ID `Fqmfs1DZZRz5HnTdhPKCs`.

| Area | Files and behavior |
| --- | --- |
| Foundation | Node 22.23.2, Next.js 15.5.31, React and React DOM 19.3.1, Tailwind CSS 4.3.5, TypeScript 5.9.3, Lucide React 0.511.0, ESLint 9.39.5. See package-lock.json for the resolved tree. |
| Shell | app/layout.tsx, app/globals.css, styles/tokens.css and components/layout provide Urbanist, theme variables, header, skip link, mobile navigation and footer. Shared controls live in components/ui. |
| Brand | Both SVGs in public/brand match the approved originals by SHA-256. components/brand supplies the logo and orbital artwork. |
| Homepage | app/page.tsx composes the hero, product, operating model, cloud partners and conditional contact section. components/home/Hero.module.css handles the background and slider layout. |
| Content | content/company.ts, technologies.ts, cloud-providers.ts, navigation.ts and site-config.ts control copy and route availability. No mailbox or production URL is configured. |
| Metadata | app/robots.ts and app/sitemap.ts are present. The layout keeps the unconfigured preview out of indexing. Add page-specific canonicals and Open Graph URLs as new routes become available. |

## Independent verification

- Lint and TypeScript passed using `npm.cmd run lint` and `npm.cmd run typecheck`. No test script is defined in package.json.
- Served the existing build locally. The homepage, robots.txt, sitemap.xml and 12 referenced local assets returned successful responses. One H1 and all four internal fragment targets were present. An invalid URL returned 404 as expected.
- Direct requests to /products and /company returned 404 by design in this phase. Visible links use /#products and /#company. Switch them only after the standalone routes work.
- At 1440 px, pressing Enter on Previous tools moved the slider from 0 to 532 px and announced items 4–9. Enter on Next tools returned it to 0 and announced 1–6. All nine names were present. One pointer attempt after viewport changes did not advance. Retest after resizing before sign-off.
- Checked page width at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. No page-wide horizontal overflow. Reviewed the [desktop](screenshots/phase-01/home-desktop-1440.png) and [mobile](screenshots/phase-01/home-mobile-390.png) captures. The palette, headline and provider composition follow the approved direction. The product section uses the permitted text fallback. Business contact stays hidden.
- The mobile menu focused Home on opening. Escape closed the menu and returned focus to the trigger. Tab behavior needs correction below.
- Outstanding checks include a clean install and fresh production build, Lighthouse, 200% zoom, reduced motion, JavaScript disabled, real-device swipes and screen reader testing. No performance scores are claimed.

## Findings for Opus 5.6

1. **Mobile keyboard focus escapes behind the backdrop.** In components/layout/MobileMenu.tsx, inspect the keyboard effect and backdrop around lines 29–77. At 390 px open the menu, tab to Company and press Tab again. Visit Rwaq Meet receives focus behind the blur while the menu stays expanded. Close the menu when focus leaves or implement a complete modal focus cycle with an accessible close control. Test Tab, Shift+Tab, Escape and link activation. Focus must never be obscured.
2. **Slider layout varies with scrollbars.** At 390 px with a 15 px scrollbar the track measured 231 px and showed one tool. The reference and saved mobile screenshot show two. Check components/home/Hero.module.css around line 105. Fit two where the longest names remain readable, preserving a single slot at narrow widths. Test both overlay and classic scrollbars.
3. **Keep slider state synchronized.** In components/home/TechnologySlider.tsx the button handler announces ranges, while native scrolling only updates the index. Verify the visible range after touch, resize and repeated clicks. Announce settled user changes once and avoid leaving stale announcements.
4. **Review public claims.** The extra operating-model text in content/company.ts around lines 64–76 makes broader claims about in-house work, ownership of every product and daily support. Narrow it to the verified Rwaq Meet responsibilities or obtain confirmation before launch.

## Reproduction and next phase

For development run `npm.cmd run dev` and use the URL printed by Next.js. For a fresh production check in a clean checkout, run `npm.cmd ci`, `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run build`, then `npm.cmd start -- -H 127.0.0.1 -p 3186`. Review at http://127.0.0.1:3186/ while the server is running. The review server was stopped after testing.

Continue with the [page plan](../page-plan.md), [brand guidelines](../brand/guidelines.md) and [review checklist](../review-and-operations.md). Build Products, Company, conditional Contact and the custom 404. Keep the domain, monitored inbox, reviewed policy text, approved product captures and additional languages pending until supplied. Do not deploy.
