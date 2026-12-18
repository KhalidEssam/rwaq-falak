import { siteConfig } from "./site-config";

export const contactCopy = {
  metadata: {
    title: "Contact",
    description:
      "Contact Rwaq Falak about company enquiries, business opportunities and partnerships. For Rwaq Meet account or booking help, use product support.",
  },
  hero: {
    eyebrow: "Contact",
    headingPrimary: "Get in touch",
    headingSecondary: "with Rwaq Falak.",
    description:
      "For company enquiries, business opportunities and potential partnerships, contact Rwaq Falak.",
  },
  details: {
    eyebrow: "Company email",
    copyLabel: "Copy email address",
    copiedFeedback: "Email address copied.",
    unsupportedFeedback:
      "Copy isn't available here. Select the address to copy it.",
  },
  support: {
    eyebrow: "Product help",
    heading: "Need help with Rwaq Meet?",
    description:
      "For booking, account, ticket or payment enquiries, contact the Rwaq Meet support team.",
    actionLabel: "Get product support",
    actionHref: siteConfig.productSupportUrl,
  },
} as const;
