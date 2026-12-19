# Rwaq Falak · Brand guidelines v1.0

Finalized 18 December 2026. Codex maintains the identity and UI direction for the company website. [OpenShip](https://openship.io/) is the primary UI reference. Use the original Rwaq Falak artwork and copy below.

[Desktop hero](home-desktop.png) · [Mobile hero](home-mobile.png) · [Cloud partners](cloud-partners.png) · [Symbol](falak-mark.svg) · [Horizontal logo](falak-lockup.svg)

## Direction

Give someone checking the company behind Rwaq Meet a clear answer within the opening screen. Let them visit the platform or read about the company. Use a precise, warm, accountable voice. “We run it, too” introduces the idea, and the next sentence explicitly names the owner and the product.

The [OpenShip homepage](https://openship.io/) pairs a compact navigation capsule with a centered headline, a lighter italic second line, paired actions and a broad product preview. On mobile the actions stack. Keep that rhythm. Place the technology slider in the colored area above the arcs. Follow it with a large Rwaq Meet demonstration. Give cloud providers a separate section further down the page.

Write **Rwaq Falak** and **Rwaq Meet** consistently. Use “we” for company actions and the full company name for ownership. Use sentence case for headings and buttons. State what people can do with the product. Avoid superlatives, invented scale claims and implied endorsements.

## Logo

Two arches suggest a covered walkway. The inner stroke forms a lowercase r. A detached dot at the foot of the outer arch becomes a point on an orbit in larger artwork. The two shapes connect the name to the site without requiring a literal illustration of space.

- Use the horizontal logo in the header, aligned with the page margin. Its Urbanist lettering is outlined. Keep the SVG proportions and spacing intact.
- Use the symbol alone for compact placements. Recommended minimums are 24 px for the symbol and 128 px for the horizontal logo. Check a simplified favicon separately at 16 px.
- Leave clear space of at least a quarter of the symbol height on all sides. Use ink on white or white on ink. Change all fills together when reversing. Keep it upright in both reading directions.
- Preserve the independent Rwaq Meet logo in product screenshots. Avoid combining both marks into a new logo.

## Palette

| Role | Value | Use | Contrast on white |
| --- | --- | --- | --- |
| White | #FFFFFF | Main canvas, text on ink | — |
| Ink | #191824 | Logo, headings, primary action | 17.54:1 |
| Body | #565463 | Paragraphs and navigation | 7.38:1 |
| Quiet | #716B80 | Italic second line | 5.10:1 |
| Iris | #5943B2 | Focus, links, selected states and orbital point | 7.32:1 |
| Outline | #888593 | Secondary button boundary | 3.61:1 |
| Lilac | #E9E3FA | Soft background color | Decorative |
| Apricot | #FBE2CD | Soft background color | Decorative |

Keep the main copy on white. Fade Apricot and Lilac together near the lower edge of the hero. Use ink for slider names and solid text colors throughout. Keep the orbit below the type. The original [identity board](identity-study.png) documents the palette only. Use the updated hero files for layout.

## Typography and layout

Use [Urbanist](https://fonts.google.com/specimen/Urbanist) for English, with true italic for the second line. The following sizes are visual targets. Let the heading wrap and the section grow at increased zoom.

| Element | Desktop at 1440 px | Mobile at 390 px |
| --- | --- | --- |
| Outer margin | 56 px | 20 px |
| Header | 172 px logo, centered navigation, contact on right | 140 px logo, 44 px menu control |
| Heading | 94 px, 1.02 line height | 44 px, 1.1 line height |
| Heading weights | 585 upright, 340 italic | Same emphasis, reduce size fluidly on narrow screens |
| Supporting copy | 22/33 px, about 620 px wide | 18/27 px, within gutters |
| Actions | Inline, 58 px high, 14 px gap | Stacked, 52 px high, 12 px gap |
| Section heading | 56/60 px, weight 585 | 34/39 px |
| Body | 18/28 px, weight 475 | 17/26 px |
| Slider names | 25 px, weight 640 | 21 px |
| Section gaps | 112–144 px | 64–80 px |

Keep the two lines in one semantic heading. Use slightly tight English headline tracking, around −0.04 em. If Arabic is included, test [Alexandria](https://fonts.google.com/specimen/Alexandria) with natural spacing, more line height, and weight contrast instead of artificial slant. Mirror layout and directional controls while preserving logo orientation.

## Components and art direction

The [social sharing image](rwaq-falak-social.png) uses the approved horizontal logo, headline and domain at 1200 × 630. Preserve the wide composition and keep the [vector source](rwaq-falak-social.svg) for future edits. The [local Latin fonts](urbanist/) are the variable regular and italic faces from the Next.js Urbanist build, supplied with the [Urbanist license](urbanist/OFL.txt).

- **Grid.** Center sections within 1200 px. Use a 4 px spacing unit and generous outer margins. Alternate centered statements with left-aligned detail. Keep reading columns below 70 characters. Avoid grids of decorative cards.
- **Navigation.** Use the outlined white capsule for the three main links. Mark the current destination with weight and an underline. Move links and the contact action into a menu before they collide. Escape closes the menu and returns focus. Maintain a 44 px minimum target.
- **Actions.** One filled ink action per group. Secondary actions use a 1 px outline. Round the ends fully. Show external destinations with a diagonal arrow. Use Iris and an underline for text links. Use a 3 px Iris focus ring offset by 3 px on light surfaces and a white ring on Ink.
- **Slider.** Put six names across the desktop hero and two at 390 px, with visible previous and next controls. Scroll at 32 px per second and fade both edges of the moving row to draw attention to the centre. Keep the controls and manually positioned names fully opaque. Use a single still orbit beneath the row. See [behavior and content](../page-plan.md#technology-slider).
- **Product imagery.** Use a large approved capture of event discovery and one smaller mobile detail if available. Keep product colors intact. Use one legible crop on phones. Remove account details, personal information and active QR codes. Supply alt text and a meaningful caption. Omit the frame when media is unavailable.
- **Cloud partners.** Use a quiet white section with a prominent heading, short explanation and aligned provider names with roles. Thin rules separate rows. Plain names are the baseline. Use approved brand assets only where supplied. No certification badges or generic stock cloud illustrations.
- **Motion.** Use 150–200 ms feedback on controls and 280 ms for a user-initiated slider move. Keep the orbit still. With reduced motion, apply state changes immediately. Never delay first paint for an introduction.

Use the [page plan](../page-plan.md) for section order and the [review checklist](../review-and-operations.md) for sign-off. The visual files are design references. Build all headings, controls and lists with live text.
