# Implementation prompt 01 · Rwaq Falak

**For Gemini Neon and Opus 5.6** · First local Next.js preview · 18 December 2026

Read the [website brief](website-brief.md), [brand guidelines](brand/guidelines.md), [page plan](page-plan.md) and [review checklist](review-and-operations.md). Treat [OpenShip](https://openship.io/) as the primary UI reference. The Rwaq Falak files govern copy, brand assets, interaction and scope. Recreate the sense of scale and whitespace using original components.

## Working order

1. **Gemini Neon** builds the Next.js foundation, shared header and footer, type and color styles, responsive hero, technology slider, product showcase and remaining Home sections. Return the file list, local run instructions and two hero screenshots before handing over.
2. **Opus 5.6** continues from that same work. Finish Products, Company, conditional Contact and the 404 experience. Check all links, refine responsive behavior, add tests and return the complete preview. Preserve the shared styles and components. Record any intentional changes to the first pass.
3. **Codex** reviews the combined result against the visual references and acceptance checks. Keep the two implementation passes sequential. Leave publishing to a separate release decision.

## Build

- Inspect the working directory first. Preserve all existing documentation, assets, local tools and unrelated edits. Use Next.js App Router and TypeScript. Prefer static content and server-rendered pages with client behavior limited to interactive elements. Document the package manager and reproducible commands.
- Use the supplied [horizontal logo](brand/falak-lockup.svg) and [symbol](brand/falak-mark.svg). Set Urbanist upright and true italic. Define reusable typography, spacing, focus, button and color styles from the guidelines. Render all copy as selectable text. The PNG and full-layout SVG designs are visual references only.
- Match the [1440 px](brand/home-desktop.png) and [390 px](brand/home-mobile.png) headers and heroes. Keep the statement of ownership visible on first load. The launch inbox is unconfirmed, so omit “Get in touch” and its links until configured. Preserve header alignment when absent.
- Build Home in the exact [section order](page-plan.md#home). The [slider](page-plan.md#technology-slider) must expose all nine tools, wrap on previous and next, support swipe and keyboard use, and remain usable without JavaScript. Keep controls visible when needed. No autoplay.
- Build [Our cloud partners](brand/cloud-partners.png) as a separate section with the anchor `cloud-partners`. Include AWS, Vercel, Cloudflare, Supabase and Upstash with their roles from the plan. Use text names and a responsive list. Keep content local. No provider SDKs, provider connections or certification badges.
- Implement `/products` and `/company` as complete pages. Include the product and support links from the plan. Use approved product imagery if available, otherwise use the specified text presentation. Keep the Contact template ready for a verified inbox. Exclude unpublished routes, empty links and policy drafts from public navigation and indexing. Supply titles and descriptions, and return 404 for unknown paths.
- Use English for this preview. Keep text separate from layout and use logical spacing for future localization. Do not add an inactive language switcher. No trackers, credentials, external APIs, form submissions or changes to Rwaq Meet. No deployment.

## Return for review

- Changed files and short architecture notes, install and run commands, plus lint, type check, tests and production build results. Distinguish failures from checks you could not run.
- Desktop and mobile screenshots of the full Home page, slider after advancing, cloud partners, Products, Company, mobile menu and 404. Capture one keyboard focus state.
- Test 360, 390, 768 and 1440 px, 200% zoom, reduced motion and keyboard navigation. Check wraparound in both directions and confirm the tools remain available with scripting disabled. Record any untested real-device behavior.
- List unresolved content, visual deviations and their reasons. Keep the company inbox, production domain, reviewed policy copy, additional languages and product captures as explicit inputs if still unavailable.
