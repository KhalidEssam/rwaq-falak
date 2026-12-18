import { siteConfig } from "./site-config";

export const productsCopy = {
  metadata: {
    title: "Products",
    description:
      "Rwaq Meet is an events and community platform in Egypt for discovering events, booking tickets and joining communities. Developed, owned and operated by Rwaq Falak.",
  },
  hero: {
    eyebrow: "Our products",
    headingPrimary: "Rwaq Meet.",
    headingSecondary: "Events and communities in Egypt.",
    description:
      "Rwaq Meet brings event discovery, ticket booking and community participation together in one platform for attendees, hosts and organizers.",
    ownershipStatement: "Developed, owned and operated by Rwaq Falak.",
    primaryCta: {
      label: "Visit Rwaq Meet",
      href: siteConfig.productUrl,
    },
    secondaryCta: {
      label: "Explore how it works",
      href: "#how-it-works",
    },
  },
  presentation: {
    id: "how-it-works",
    eyebrow: "How it works",
    headingPrimary: "One platform,",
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
    eyebrow: "Behind the product",
    headingPrimary: "Built and run",
    headingSecondary: "by Rwaq Falak.",
    description:
      "Rwaq Falak develops Rwaq Meet for the web and mobile and maintains the software and infrastructure behind the platform.",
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
