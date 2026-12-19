# Rwaq Falak · Page and section plan

Version 1.0 · 18 December 2026 · [Brand guidelines](brand/guidelines.md) · [Website brief](website-brief.md)

Use [OpenShip](https://openship.io/) as the primary UI reference for spacing, headline contrast, navigation and the transition from the tool slider into a product demonstration. Give Rwaq Falak its own language, artwork and company-specific journeys.

## Site map

| Destination | Purpose | Primary action |
| --- | --- | --- |
| Home · `/` | Identify the owner, see its work and understand the technology behind it | Visit Rwaq Meet |
| Products · `/products` | Understand how Rwaq Meet works for attendees and hosts | Visit Rwaq Meet |
| Company · `/company` | Learn how Rwaq Falak develops and operates its products | Get in touch |
| Contact · `/contact` | Route business and support enquiries correctly | Email Rwaq Falak |
| Privacy · `/privacy` | Explain the company site's data practices | Contact the responsible team |
| Terms · `/terms` | Explain the scope of company site terms if adopted | Return home |
| Missing page · HTTP 404 | Recover from an invalid URL | Back to home |

**Shared header.** Logo links home. The center capsule contains Home, Products and Company. “Get in touch” opens Contact. Use a single mobile menu with the same order. Mark the current page. Keep the primary product link in the hero visible without opening navigation.

**Shared footer.** Use the horizontal logo, “Rwaq Falak owns and operates Rwaq Meet”, the main routes, [Rwaq Meet](https://rwaq-meet.com/), [product support](https://rwaq-meet.com/support) and published policy links. End with the current year and company name. Omit unavailable destinations across the header, footer and inline calls to action. No empty social links.

**Language.** English is the working preview language. Keep all copy together by page and keep layout direction flexible. Show a language switch only when an equivalent destination is ready. Preserve product URLs in both directions.

## Home

1. **Hero.** “We build software.” / *“We run it, too.”* Follow with “Rwaq Falak is a digital venture company. We own and operate Rwaq Meet, an events and community platform in Egypt.” Pair [Visit Rwaq Meet](https://rwaq-meet.com/) with **About us** → `/company`.
2. **Our tech stack.** Show the [slider](#technology-slider) in the soft wash under the two actions. Let the orbit lead to product imagery. [Desktop](brand/home-desktop.png) · [Mobile](brand/home-mobile.png)
3. **Rwaq Meet.** “Find an event. Meet your community.” Pair a large discovery screenshot with “People use Rwaq Meet to explore events across Egypt, book tickets and join communities. Hosts use it to publish events and manage attendance.” Link **Explore the product** → `/products`. If there is no approved screenshot, use the product name, copy and link as a complete text section.
4. **How we work.** “What happens after launch?” Explain the ongoing work through one concrete example. “A booking starts online and ends at the door. We build the tools people use to reserve a place and the tools organizers use to check them in.” Link **Meet Rwaq Falak** → `/company`.
5. **Our cloud partners.** Use the [provider section](#cloud-partners) after the operating example. The first slider answers what we build with. This section explains where the product runs.
6. **Company enquiries.** “Want to talk about Rwaq Meet or a partnership?” Lead to **Get in touch** → `/contact`. Add a smaller support link for account, ticket and payment issues. If the company inbox is unavailable, omit the business invitation and keep product support in the footer.

### Technology slider

Show these names in order. The categories below are editorial context for the implementers. Display the individual tools as one continuous list.

| Order | Tools | Use |
| --- | --- | --- |
| 1–3 | Next.js · React · TypeScript | Web application and shared code |
| 4–6 | NestJS · Node.js · Tailwind CSS | Backend services and web styling |
| 7–8 | React Native · Expo | Mobile application |
| 9–11 | PostgreSQL · Redis · Neon | Databases and caching |
| 12–16 | MapLibre · Zod · Resend · Playwright · Sentry | Maps, validation, email, browser testing and error monitoring |

- Start with Next.js. Fit six names at 1440 px, roughly four at tablet widths and two at 390 px. Allow a single item at narrow widths or high zoom. Adjust spacing for the longest name. Avoid page-wide horizontal overflow.
- Scroll continuously while visible, with soft fades at both ends. Pause on hover and provide a pause and resume button. Touch, keyboard and arrow controls switch to manual navigation. Advance one item per press and wrap at either end. Keep each name available once to assistive technology and announce the visible range only after a manual change. Disable autoplay for reduced motion.
- Use a semantic list that wraps or scrolls without JavaScript. Hide inactive controls if everything fits. Use readable names even if icons fail. These tools describe the product portfolio and do not prescribe dependencies for the company site.

### Cloud partners

[Section design](brand/cloud-partners.png) · Use the label **Our cloud partners** in the design preview. Heading “Where our software runs.” Supporting line “The platforms we use to deploy, connect and operate Rwaq Meet.”

| Provider | Role shown in the preview |
| --- | --- |
| AWS | Background processing |
| Vercel | Web hosting and deployments |
| Cloudflare | Network connectivity |
| Supabase | Database and authentication |
| Upstash | Redis caching |

Use a static two-column composition. On mobile, place the introduction above the list, then stack each role beneath its name when needed. Keep it readable without interaction. No rotating provider carousel, outbound sales links, certification badges or copied vendor artwork.

**Publication status.** The owner confirmed all five providers for “Our cloud partners” on 18 December 2026. Explain the services used in daily work. Make no claim of certification, formal partner tiers or vendor endorsement. Recheck each role when the infrastructure changes.

**Internal provenance.** The Rwaq Meet web and mobile manifests and project README support the tool list. The AWS operations notes, December 2026 deployment review, database documentation and Redis integration support the provider examples. Keep this note, account details and infrastructure configuration out of public content.

## Products

1. **Product introduction.** Use “Rwaq Meet” as the heading, identify Rwaq Falak as owner and operator, and show **Visit Rwaq Meet**. Give this one product the full page. Add a product index only when another product is ready to publish.
2. **For attendees.** “From finding an event to walking in.” Show three captioned steps in sequence — discover an activity, reserve a place, present the ticket. Use one clear screenshot at a time. Avoid mock prices and simulated live counts.
3. **For organizers.** “Run an event from one place.” Explain publishing a listing, managing ticket availability and checking people in. Use an approved organizer view or concise text.
4. **Communities.** “Stay in touch after the event.” Explain joining a group and discovering what it hosts next.
5. **Product handoff.** Repeat the direct platform link. Route active booking questions to [Rwaq Meet support](https://rwaq-meet.com/support). Keep current pricing, login and checkout on the platform.

## Company

1. **Identity.** “The company behind Rwaq Meet.” Introduce Rwaq Falak as a digital venture company that develops, owns and operates SaaS products.
2. **Operating model.** Use three short editorial paragraphs under **Build**, **Own** and **Operate**. Connect each to a tangible Rwaq Meet responsibility, from designing a booking journey to maintaining it after release.
3. **Our work.** Pair a product detail with **Explore Rwaq Meet** → `/products`. Link **Our cloud partners** to `/#cloud-partners` using the published section label. Keep the provider list in one place.
4. **Business contact.** Invite relevant enquiries through Contact. Omit invented founding dates, team profiles, addresses, investment claims and client services.

## Contact

1. **Introduction.** “Get in touch with Rwaq Falak.” Explain that this channel is for company and partnership enquiries.
2. **Company email.** Show the verified address as selectable text and an email link. Keep it accessible if the visitor has no email app. No form or delivery success state in v1. Until the inbox is verified, keep the route out of public navigation and omit business calls to action.
3. **Product help.** “Need help with a ticket, payment or account?” Link directly to [Rwaq Meet support](https://rwaq-meet.com/support). Keep the product support address separate from company enquiries.

## Policies and missing pages

- **Privacy.** Use a narrow reading column with page title, effective date, company site scope, actual data flows, providers, retention, contact and a link to the [product privacy policy](https://rwaq-meet.com/privacy). Verify against the final host and integrations. Publish only reviewed text.
- **Terms.** If adopted, use the same reading template with effective date, scope, site use, intellectual property, external services and company contact. Direct product users to [Rwaq Meet terms](https://rwaq-meet.com/terms). Keep draft pages out of navigation and the sitemap.
- **404.** “We couldn’t find that page.” Offer **Back to home** and **Explore products**. Use the small arch symbol. Return HTTP 404. No automatic redirect.
