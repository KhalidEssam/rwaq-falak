import { isCompanyContactAvailable, siteConfig } from "./site-config";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  available: boolean;
}

export const primaryNavItems: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    available: true,
  },
  {
    id: "products",
    label: "Products",
    href: siteConfig.routes.productsPageReady ? "/products" : "/#products",
    available: true,
  },
  {
    id: "company",
    label: "Company",
    href: siteConfig.routes.companyPageReady ? "/company" : "/#company",
    available: true,
  },
];

export const headerContactAction: NavItem | null = isCompanyContactAvailable
  ? {
      id: "contact",
      label: "Get in touch",
      href: siteConfig.routes.contactPageReady
        ? "/contact"
        : `mailto:${siteConfig.companyContactEmail}`,
      available: true,
    }
  : null;

export const footerCompanyLinks: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    available: true,
  },
  {
    id: "products",
    label: "Products",
    href: siteConfig.routes.productsPageReady ? "/products" : "/#products",
    available: true,
  },
  {
    id: "company",
    label: "Company",
    href: siteConfig.routes.companyPageReady ? "/company" : "/#company",
    available: true,
  },
  {
    id: "cloud-partners",
    label: "Cloud partners",
    href: "/#cloud-partners",
    available: true,
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    available: siteConfig.routes.contactPageReady,
  },
  {
    id: "privacy",
    label: "Privacy Policy",
    href: "/privacy",
    available: siteConfig.routes.privacyPageReady,
  },
  {
    id: "terms",
    label: "Terms of Use",
    href: "/terms",
    available: siteConfig.routes.termsPageReady,
  },
];

export const footerPlatformLinks: NavItem[] = [
  {
    id: "rwaq-meet",
    label: "Visit Rwaq Meet",
    href: siteConfig.productUrl,
    external: true,
    available: true,
  },
  {
    id: "rwaq-meet-support",
    label: "Product support",
    href: siteConfig.productSupportUrl,
    external: true,
    available: true,
  },
];

export function getAvailableLinks(items: NavItem[]): NavItem[] {
  return items.filter((item) => item.available);
}
