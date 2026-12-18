import type { PolicyDocument } from "./legal";
import { siteConfig } from "./site-config";

/**
 * Development-only preview fixtures for verifying the PolicyPage template
 * when POLICY_TEMPLATE_PREVIEW=1 in development mode.
 * Never published or exposed in production.
 */
export const privacyPolicyTemplatePreview: PolicyDocument = {
  slug: "privacy",
  title: "Privacy Policy (Template preview)",
  eyebrow: "Template preview — not a policy",
  effectiveDate: "Template preview — replace with owner-reviewed date",
  lastUpdatedDate: "Template preview — replace with owner-reviewed date",
  isTemplatePreview: true,
  introduction: [
    "Template preview — not a policy. Replace with owner-reviewed text before enabling /privacy.",
  ],
  sections: [
    {
      id: "scope",
      title: "1. Company website scope",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "Template preview — not a policy. Replace with owner-reviewed text covering the Rwaq Falak corporate website independently from ",
            {
              text: "Rwaq Meet",
              href: siteConfig.productPrivacyUrl,
              external: true,
            },
            ".",
          ],
        },
      ],
    },
    {
      id: "data-flows",
      title: "2. Hosting and data handling",
      blocks: [
        {
          type: "subheading",
          text: "Template subheading",
        },
        {
          type: "paragraph",
          segments: [
            "Template preview — not a policy. Replace with owner-reviewed text.",
          ],
        },
        {
          type: "list",
          items: [
            ["Template preview — not a policy. Replace with owner-reviewed text."],
          ],
        },
      ],
    },
  ],
  contactNote: [
    "Template preview — not a policy. Replace with owner-reviewed text.",
  ],
  relatedLinks: [
    {
      label: "Rwaq Meet Privacy Policy",
      href: siteConfig.productPrivacyUrl,
      external: true,
    },
    {
      label: "Back to home",
      href: "/",
    },
  ],
};

export const termsOfUseTemplatePreview: PolicyDocument = {
  slug: "terms",
  title: "Terms of Use (Template preview)",
  eyebrow: "Template preview — not a policy",
  effectiveDate: "Template preview — replace with owner-reviewed date",
  lastUpdatedDate: "Template preview — replace with owner-reviewed date",
  isTemplatePreview: true,
  introduction: [
    "Template preview — not a policy. Replace with owner-reviewed text before enabling /terms.",
  ],
  sections: [
    {
      id: "scope",
      title: "1. Scope of terms",
      blocks: [
        {
          type: "paragraph",
          segments: [
            "Template preview — not a policy. Replace with owner-reviewed text covering the Rwaq Falak corporate website independently from ",
            {
              text: "Rwaq Meet terms",
              href: siteConfig.productTermsUrl,
              external: true,
            },
            ".",
          ],
        },
      ],
    },
  ],
  contactNote: [
    "Template preview — not a policy. Replace with owner-reviewed text.",
  ],
  relatedLinks: [
    {
      label: "Rwaq Meet Terms of Use",
      href: siteConfig.productTermsUrl,
      external: true,
    },
    {
      label: "Back to home",
      href: "/",
    },
  ],
};
