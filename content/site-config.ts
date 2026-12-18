export interface SiteConfig {
  companyName: string;
  productName: string;
  locale: string;
  dir: "ltr" | "rtl";
  /**
   * Production domain is not yet confirmed.
   * Set NEXT_PUBLIC_SITE_URL when a verified company domain is provisioned.
   * Never set this to rwaq-meet.com.
   */
  productionUrl: string | null;
  productUrl: string;
  productSupportUrl: string;
  /**
   * Monitored company email address is not yet confirmed.
   * Keeping this null omits business contact invitations until verified.
   */
  companyContactEmail: string | null;
  /**
   * Route availability flags for Phase 02 expansion by Opus 5.6.
   * Flip each flag to true as its route is implemented and reviewed.
   */
  routes: {
    productsPageReady: boolean;
    companyPageReady: boolean;
    contactPageReady: boolean;
    privacyPageReady: boolean;
    termsPageReady: boolean;
  };
}

const configuredProductionUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || null;

export const siteConfig: SiteConfig = {
  companyName: "Rwaq Falak",
  productName: "Rwaq Meet",
  locale: "en",
  dir: "ltr",
  productionUrl: configuredProductionUrl,
  productUrl: "https://rwaq-meet.com/",
  productSupportUrl: "https://rwaq-meet.com/support",
  companyContactEmail: null,
  routes: {
    productsPageReady: false,
    companyPageReady: false,
    contactPageReady: false,
    privacyPageReady: false,
    termsPageReady: false,
  },
};

export const isCompanyContactAvailable = Boolean(
  siteConfig.companyContactEmail || siteConfig.routes.contactPageReady
);
