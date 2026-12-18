# Rwaq Falak website brief

Version 1.0 · 18 December 2026

## Confirmed scope

Rwaq Falak is a digital venture company that develops SaaS products. It owns and operates Rwaq Meet. The company site will use Next.js. Gemini Neon and Opus 5.6 will implement it. Codex owns brand identity and guidelines, logo, color, design principles, UI design and style, art direction, planning, architecture, implementation prompts, review and launch readiness.

The owner selected [OpenShip](https://openship.io/) as the primary UI reference and approved the Rwaq Falak visual direction. Follow the [brand guidelines](brand/guidelines.md), [page and section plan](page-plan.md) and [first implementation prompt](implementation-01.md), in that order.

## Homepage copy

**Rwaq Falak**

We build software.\
*We run it, too.*

Rwaq Falak is a digital venture company. We own and operate Rwaq Meet, an events and community platform in Egypt.

Primary action [Visit Rwaq Meet](https://rwaq-meet.com/) · Secondary action **About us** opens `/company`.

Place the [tool slider](page-plan.md#technology-slider) directly below the actions. Follow the product showcase and company example with the [cloud partners section](page-plan.md#cloud-partners). The owner confirmed AWS, Vercel, Cloudflare, Supabase and Upstash.

**Rwaq Meet**

People across Egypt use Rwaq Meet to discover events, book tickets and join communities. Organizers use it to publish events and manage ticket sales.

[Visit Rwaq Meet](https://rwaq-meet.com/)

Questions about an account, booking or payment? [Get help from Rwaq Meet](https://rwaq-meet.com/support).

## Content decisions

| Item | Source or next action |
| --- | --- |
| Company positioning and product ownership | Supplied by the company owner. Keep both verbs, “owns” and “operates”, in every language. |
| Product description | Checked against the [public product site](https://rwaq-meet.com/) on 18 December 2026. Recheck before publishing. |
| Customer help | The [product support page](https://rwaq-meet.com/support) handles accounts, bookings and payments. |
| Company contact | Obtain a monitored company address or other approved route. Do not repurpose a product support inbox. |
| Identity | Use Rwaq Falak and the supplied vector logo. Confirm the production domain, any additional languages and approved product imagery before their use. |
| Additional claims | Omit unconfirmed products, services, team biographies, customer counts, partner logos and corporate registration information. |

## Implementation sequence

1. **First preview.** Build the smallest complete company-to-product journey in Next.js. Keep the ownership statement and links in rendered HTML. Use local content and ordinary links so the page works independently of Rwaq Meet services. Preserve existing workspace tooling.
2. **Review.** Return the source diff or file list, local run instructions, mobile and desktop previews, and build results. Codex will check the message, reading order and navigation before further polish.
3. **Launch candidate.** Incorporate review findings and approved assets, language versions and company contact. Add production metadata, error handling and tests for the primary journeys. Keep hosting configuration separate from Rwaq Meet.
4. **Release review.** Follow the [review and operations checklist](review-and-operations.md). Record unresolved items and the release recommendation before deployment.

For the first version, avoid introducing accounts, payments, a database, a CMS, analytics or a live events feed without a concrete company-site need.
