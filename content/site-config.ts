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
   * Production domain is not yet confirmed.
   * Set NEXT_PUBLIC_SITE_URL when a verified company domain is provisioned.
   * Never set this to rwaq-meet.com.
   */
  productionUrl: string | null;
  productUrl: string;
  productSupportUrl: string;
  productPrivacyUrl: string;
  productTermsUrl: string;
  /**
   * Monitored company email address is not yet confirmed.
   * Set NEXT_PUBLIC_COMPANY_CONTACT_EMAIL when a verified inbox is ready.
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
  productUrl: "https://rwaq-meet.com/",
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
