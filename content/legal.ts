export type PolicySegment =
  | string
  | {
      text: string;
      href: string;
      external?: boolean;
    };

export type PolicyBlock =
  | {
      type: "paragraph";
      segments: PolicySegment[];
    }
  | {
      type: "list";
      items: PolicySegment[][];
    }
  | {
      type: "subheading";
      text: string;
    };

export interface PolicySection {
  id: string;
  title: string;
  blocks: PolicyBlock[];
}

export interface PolicyRelatedLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface PolicyDocument {
  slug: "privacy" | "terms";
  title: string;
  eyebrow: string;
  effectiveDate: string;
  lastUpdatedDate: string;
  introduction: PolicySegment[];
  sections: PolicySection[];
  contactNote?: PolicySegment[];
  relatedLinks: PolicyRelatedLink[];
  isTemplatePreview?: boolean;
}

/**
 * Only owner-reviewed and approved company policy text may be added here.
 * While these remain null, /privacy and /terms stay excluded from navigation,
 * excluded from the sitemap, non-indexable, and return HTTP 404 publicly.
 */
export const privacyPolicy: PolicyDocument | null = null;
export const termsOfUse: PolicyDocument | null = null;
