import { siteConfig } from "./site-config";

export const companyCopy = {
  metadata: {
    title: "Rwaq Falak — We Build and Operate Software Products",
    description:
      "Rwaq Falak is a digital venture company that develops, owns and operates SaaS products, including Rwaq Meet, an events and community platform in Egypt.",
  },
  hero: {
    headingPrimary: "We build software.",
    headingSecondary: "We run it, too.",
    description:
      "Rwaq Falak is a digital venture company. We own and operate Rwaq Meet, an events and community platform in Egypt.",
    primaryCta: {
      label: "Visit Rwaq Meet",
      href: siteConfig.productUrl,
    },
    secondaryCta: {
      label: "About us",
      href: siteConfig.routes.companyPageReady ? "/company" : "/#company",
    },
  },
  productShowcase: {
    id: "products",
    eyebrow: "Rwaq Meet",
    headingPrimary: "Find an event.",
    headingSecondary: "Meet your community.",
    description:
      "People use Rwaq Meet to explore events across Egypt, book tickets and join communities. Hosts use it to publish events and manage attendance.",
    ownershipStatement: "Owned and operated by Rwaq Falak.",
    primaryCta: {
      label: "Visit Rwaq Meet",
      href: siteConfig.productUrl,
    },
    secondaryCta: {
      label: "Explore the product",
      href: "/products",
      available: siteConfig.routes.productsPageReady,
    },
    capabilities: [
      {
        audience: "For attendees",
        summary:
          "Discover events across Egypt, reserve tickets online and stay connected with local communities.",
      },
      {
        audience: "For hosts",
        summary:
          "Publish event listings, manage ticket availability and check attendees in at the door.",
      },
    ],
  },
  operatingModel: {
    id: "company",
    eyebrow: "How we work",
    heading: "What happens after launch?",
    description:
      "A booking starts online and ends at the door. We build the tools people use to reserve a place and the tools organizers use to check them in.",
    pillars: [
      {
        index: "01",
        title: "Build",
        description:
          "We design and engineer our own web and mobile software in-house, from event discovery to door check-in.",
      },
      {
        index: "02",
        title: "Own",
        description:
          "Every product belongs to Rwaq Falak. Product direction, engineering quality and user experience stay under one roof.",
      },
      {
        index: "03",
        title: "Operate",
        description:
          "Software work continues after release. We run the infrastructure, maintain reliability and support the platform every day.",
      },
    ],
    companyCta: {
      label: "Meet Rwaq Falak",
      href: "/company",
      available: siteConfig.routes.companyPageReady,
    },
  },
  contactCta: {
    eyebrow: "Company enquiries",
    heading: "Want to talk about Rwaq Meet or a partnership?",
    primaryCtaLabel: "Get in touch",
    supportPrompt: "Questions about an account, booking or payment?",
    supportLinkLabel: "Get help from Rwaq Meet",
    supportHref: siteConfig.productSupportUrl,
  },
  footer: {
    ownershipStatement: "Rwaq Falak owns and operates Rwaq Meet.",
    supportNote: "Need help with a booking, ticket or account?",
    supportLinkLabel: "Rwaq Meet support",
    companyHeading: "Company",
    platformHeading: "Platform",
  },
} as const;
