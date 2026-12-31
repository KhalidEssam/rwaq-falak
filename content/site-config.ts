import { parseContactEmail, parseSiteUrl } from "@/lib/config-validation";
import { privacyPolicy, termsOfUse } from "./legal";

export interface RouteAvailability {
  products: boolean;
  company: boolean;
  contact: boolean;
  privacy: boolean;
  terms: boolean;
}

export interface SiteConfig {
  companyName: string;
  productName: string;
  locale: string;
  dir: "ltr" | "rtl";
  /**
   * Use https://rwaq.app only for the production build.
   * Leave unset for unindexed previews.
   */
  productionUrl: string | null;
  bookingUrl: string;
  productUrl: string;
  ownerPortfolioUrl: string;
  youtaUrl: string;
  kdeckUrl: string;
  kdeckStoreUrl: string;
  productSupportUrl: string;
  productPrivacyUrl: string;
  productTermsUrl: string;
  /**
   * Set NEXT_PUBLIC_COMPANY_CONTACT_EMAIL after verifying mail delivery.
   * Keeping this null omits /contact and all corporate contact actions.
   */
  companyContactEmail: string | null;
}

const productionUrl = parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
const companyContactEmail = parseContactEmail(
  process.env.NEXT_PUBLIC_COMPANY_CONTACT_EMAIL
);

export const siteConfig: SiteConfig = {
  companyName: "Rwaq Falak",
  productName: "Rwaq Meet",
  locale: "en",
  dir: "ltr",
  productionUrl,
  bookingUrl:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3YI6IHyPqmaLnVlgjFQ47-PzARpOY771jZll6FemnzIc0untYkA5QLm4bxnM0ZFIJ-RKfzN_m7",
  productUrl: "https://rwaq-meet.com/",
  ownerPortfolioUrl: "https://amkhaled.com/",
  youtaUrl: "https://youta.rwaq.app/",
  kdeckUrl: "https://kdeck.rwaq.app/",
  kdeckStoreUrl: "https://apps.microsoft.com/detail/9mx3tgmfxkw7",
  productSupportUrl: "https://rwaq-meet.com/support",
  productPrivacyUrl: "https://rwaq-meet.com/privacy",
  productTermsUrl: "https://rwaq-meet.com/terms",
  companyContactEmail,
};

export const isCompanyContactAvailable = siteConfig.companyContactEmail !== null;

export const isIndexable = siteConfig.productionUrl !== null;

export const routeAvailability: RouteAvailability = {
  products: true,
  company: true,
  contact: isCompanyContactAvailable,
  privacy: privacyPolicy !== null,
  terms: termsOfUse !== null,
};
