import { routeAvailability, siteConfig } from "./site-config";

export interface OperatingPillar {
  index: string;
  title: string;
  summary: string;
  practice: string;
}

export const operatingPillars: OperatingPillar[] = [
  {
    index: "01",
    title: "Build",
    summary:
      "We develop software for the web and mobile, including the tools people use to discover, book and manage events on Rwaq Meet.",
    practice:
      "For example, the booking journey on Rwaq Meet, from choosing an event to presenting a ticket.",
  },
  {
    index: "02",
    title: "Own",
    summary:
      "Rwaq Falak owns Rwaq Meet and is responsible for its product direction and continued development.",
    practice:
      "That includes deciding how the platform develops and which improvements come next.",
  },
  {
    index: "03",
    title: "Operate",
    summary:
      "We operate Rwaq Meet and maintain the software and infrastructure behind the platform.",
    practice: "That work continues after each release.",
  },
];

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
      "Rwaq Falak develops websites and apps for clients and operates Rwaq Meet. Tell us about your project in a 15-minute call.",
    primaryCta: {
      label: "Book a meeting session",
      href: siteConfig.bookingUrl,
    },
    secondaryCta: {
      label: "About us",
      href: "/company",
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
      available: routeAvailability.products,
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
    pillars: operatingPillars.map((pillar) => ({
      index: pillar.index,
      title: pillar.title,
      description: pillar.summary,
    })),
    companyCta: {
      label: "Meet Rwaq Falak",
      href: "/company",
      available: routeAvailability.company,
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
    companyHeading: "Company",
    productHeading: "Rwaq Meet",
  },
} as const;

export const companyPageCopy = {
  metadata: {
    title: "Company",
    description:
      "Learn how Rwaq Falak develops, owns and operates software products, and how that work applies to Rwaq Meet, an events and community platform in Egypt.",
  },
  hero: {
    eyebrow: "Our company",
    headingPrimary: "The company behind",
    headingSecondary: "Rwaq Meet.",
    description:
      "Rwaq Falak is a digital venture company that develops, owns and operates software products. Our work includes Rwaq Meet, an events and community platform in Egypt.",
    primaryCta: {
      label: "Explore our products",
      href: "/products",
    },
  },
  overview: {
    eyebrow: "What we do",
    headingPrimary: "Software with",
    headingSecondary: "long-term ownership.",
    paragraphs: [
      "Rwaq Falak develops software products and operates them after release. Our work today centers on Rwaq Meet, an events and community platform in Egypt.",
      "Owning a product means taking responsibility for it over time: deciding how it develops, building the changes and maintaining the systems it runs on.",
    ],
  },
  operatingModel: {
    eyebrow: "Our operating model",
    headingPrimary: "Build, own",
    headingSecondary: "and operate.",
    pillars: operatingPillars,
  },
  product: {
    eyebrow: "Our product",
    title: "Rwaq Meet",
    description:
      "An events and community platform in Egypt. People use it to explore events, book tickets and join communities. Hosts use it to publish events and manage attendance.",
    ownershipStatement: "Developed, owned and operated by Rwaq Falak.",
    primaryCta: {
      label: "Explore Rwaq Meet",
      href: "/products",
    },
    secondaryLink: {
      label: "Visit Rwaq Meet",
      href: siteConfig.productUrl,
    },
  },
  infrastructure: {
    eyebrow: "Technology",
    headingPrimary: "The technology",
    headingSecondary: "behind our work.",
    description:
      "We build with modern web and mobile technologies, including Next.js, React Native and PostgreSQL, and run Rwaq Meet on cloud platforms including Vercel, Supabase and AWS.",
    primaryLink: {
      label: "Our cloud partners",
      href: "/#cloud-partners",
    },
    secondaryLink: {
      label: "Explore our products",
      href: "/products",
    },
  },
  contact: {
    eyebrow: "Company enquiries",
    heading: "Let's talk.",
    description:
      "For company enquiries, business opportunities and partnerships.",
  },
} as const;
