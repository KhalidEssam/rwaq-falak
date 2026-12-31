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
      "We build web, mobile and desktop apps, from booking events on Rwaq Meet to arranging 3D flowers in Youta.",
    practice:
      "For example, the booking journey on Rwaq Meet, from choosing an event to presenting a ticket.",
  },
  {
    index: "02",
    title: "Own",
    summary:
      "Rwaq Falak owns Rwaq Meet, KDeck and Youta. We decide what to build next for each product.",
    practice:
      "That includes deciding how the platform develops and which improvements come next.",
  },
  {
    index: "03",
    title: "Operate",
    summary:
      "We operate all three products and maintain the software and infrastructure behind them.",
    practice: "That work continues after each release.",
  },
];

export const companyCopy = {
  metadata: {
    title: "Rwaq Falak — We Build and Operate Software Products",
    description:
      "Rwaq Falak builds websites and apps for clients. We own and operate Rwaq Meet, KDeck and Youta, a 3D bouquet studio.",
  },
  hero: {
    headingPrimary: "We build software.",
    headingSecondary: "We run it, too.",
    description:
      "Rwaq Falak builds websites and apps for clients and runs Rwaq Meet, KDeck and Youta. Tell us about your project in a 15-minute call.",
    primaryCta: {
      label: "Book a meeting session",
      href: "/book-a-meeting",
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
      label: "Explore Rwaq Meet",
      href: "/products#how-it-works",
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
      "We keep working on the details people rely on, from scanning a ticket at the door to pairing a phone with a new computer.",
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
    heading: "Want to talk about our products or a partnership?",
    primaryCtaLabel: "Get in touch",
    supportPrompt: "Questions about an account, booking or payment?",
    supportLinkLabel: "Get help from Rwaq Meet",
    supportHref: siteConfig.productSupportUrl,
  },
  footer: {
    ownershipStatement: "Rwaq Falak owns and operates Rwaq Meet, KDeck and Youta.",
    companyHeading: "Company",
    productHeading: "Products",
  },
} as const;

export const companyPageCopy = {
  metadata: {
    title: "Company",
    description:
      "Meet Khaled Esam, owner of Rwaq Falak, and explore the software products we build and run, including Rwaq Meet, KDeck and Youta.",
  },
  hero: {
    eyebrow: "Our company",
    headingPrimary: "Meet",
    headingSecondary: "Khaled",
    description:
      "Khaled Esam is the owner of Rwaq Falak and a full-stack developer based in Cairo. He founded Rwaq Meet to help people across Egypt find events and join local communities.",
    portraitAlt: "Khaled coding alongside a waving robot, illustrated for his portfolio.",
    primaryCta: {
      label: "View Khaled’s portfolio",
      href: siteConfig.ownerPortfolioUrl,
    },
    secondaryCta: {
      label: "Explore our products",
      href: "/products",
    },
  },
  overview: {
    eyebrow: "What we do",
    headingPrimary: "The company behind",
    headingSecondary: "Rwaq Meet, KDeck and Youta.",
    paragraphs: [
      "Rwaq Meet connects people with events and communities across Egypt. KDeck lets you see and control your Windows PC from an Android phone. With Youta, you can arrange flowers in 3D and send a personal gift.",
      "Rwaq Falak owns and operates all three products. We decide how each one develops, build the changes and maintain the systems it runs on.",
    ],
  },
  operatingModel: {
    eyebrow: "Our operating model",
    headingPrimary: "Build, own",
    headingSecondary: "and operate.",
    pillars: operatingPillars,
  },
  product: {
    eyebrow: "Our products",
    title: "Rwaq Meet",
    description:
      "An events and community platform in Egypt. People use it to explore events, book tickets and join communities. Hosts use it to publish events and manage attendance.",
    ownershipStatement: "Developed, owned and operated by Rwaq Falak.",
    primaryCta: {
      label: "Explore Rwaq Meet",
      href: "/products#how-it-works",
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
