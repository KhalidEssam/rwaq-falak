import { siteConfig } from "./site-config";

export const productsCopy = {
  metadata: {
    title: "Products",
    description:
      "Explore KDeck, our Android remote for Windows with live screen sharing, and Rwaq Meet, our events and community platform in Egypt.",
  },
  hero: {
    eyebrow: "Our products",
    headingPrimary: "Products we own",
    headingSecondary: "and operate.",
    description:
      "Control your computer from your phone with KDeck, or find events and communities across Egypt with Rwaq Meet.",
    primaryCta: {
      label: "Explore KDeck",
      href: "#kdeck",
    },
    secondaryCta: {
      label: "Explore Rwaq Meet",
      href: "#how-it-works",
    },
  },
  kdeck: {
    id: "kdeck",
    name: "KDeck",
    headingPrimary: "Your PC",
    headingSecondary: "in your pocket.",
    description:
      "Use your Android phone as a trackpad for Windows. With a desktop license, build a deck of shortcuts or stream your screen over WebRTC and control it in real time. Pair on Wi-Fi first, then enable remote access to connect over mobile data or another network.",
    summary:
      "KDeck turns an Android phone into a remote for Windows. Use the trackpad on Wi-Fi or, with a desktop license, see and control your PC from another network. The Windows agent is on the Microsoft Store. Android is in invitation-only testing on Google Play.",
    ownershipStatement: "Developed, owned and operated by Rwaq Falak.",
    link: { label: "Visit KDeck", href: siteConfig.kdeckUrl },
    store: { label: "Microsoft Store", href: siteConfig.kdeckStoreUrl },
    availability: "Android is in internal testing on Google Play by invitation only.",
  },
  presentation: {
    id: "how-it-works",
    eyebrow: "Rwaq Meet",
    headingPrimary: "Events in Egypt,",
    headingSecondary: "from discovery to the door.",
    description:
      "Rwaq Meet connects the people who attend events with the people who organize them, and keeps communities in touch between events.",
    audiences: [
      {
        id: "map-attendees",
        label: "Attendees",
        href: "#attendees",
        summary: "Discover events, book a place and arrive with a ticket.",
      },
      {
        id: "map-organizers",
        label: "Organizers",
        href: "#organizers",
        summary: "Publish events, manage tickets and check people in.",
      },
      {
        id: "map-communities",
        label: "Communities",
        href: "#communities",
        summary: "Join communities and see what they host next.",
      },
    ],
  },
  attendees: {
    id: "attendees",
    eyebrow: "For attendees",
    headingPrimary: "From finding an event",
    headingSecondary: "to walking in.",
    steps: [
      {
        index: "01",
        title: "Discover",
        description:
          "Explore events, activities and communities that match your interests.",
      },
      {
        index: "02",
        title: "Book",
        description:
          "Choose an event and reserve your place through Rwaq Meet.",
      },
      {
        index: "03",
        title: "Attend",
        description: "Access your ticket and present it when you arrive.",
      },
    ],
  },
  organizers: {
    id: "organizers",
    eyebrow: "For organizers",
    headingPrimary: "Run your event",
    headingSecondary: "from one place.",
    description:
      "Rwaq Meet gives organizers tools to publish events, manage ticket availability and welcome attendees at the door.",
    capabilities: [
      { index: "01", label: "Publish event listings" },
      { index: "02", label: "Set ticket types and availability" },
      { index: "03", label: "Manage event attendance" },
      { index: "04", label: "Check in attendees" },
      { index: "05", label: "Review event activity" },
    ],
  },
  communities: {
    id: "communities",
    eyebrow: "Communities",
    headingPrimary: "Stay connected",
    headingSecondary: "after the event.",
    description:
      "People can join communities, follow shared interests and discover what is happening next.",
  },
  technology: {
    id: "product-technology",
    eyebrow: "Behind our products",
    headingPrimary: "Built and run",
    headingSecondary: "by Rwaq Falak.",
    description:
      "We maintain the desktop and mobile apps that work together in KDeck and the web and mobile platforms that power Rwaq Meet.",
    link: {
      label: "See where our software runs",
      href: "/#cloud-partners",
    },
  },
  cta: {
    heading: "Explore Rwaq Meet.",
    note: "Accounts, bookings and payments are handled on the Rwaq Meet platform.",
    primaryCta: {
      label: "Visit Rwaq Meet",
      href: siteConfig.productUrl,
    },
    secondaryCta: {
      label: "Get product support",
      href: siteConfig.productSupportUrl,
    },
  },
} as const;
