import { routeAvailability, siteConfig } from "./site-config";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
  available: boolean;
}

export function currentNavLocation(item: NavItem, pathname: string) {
  if (pathname === item.href) return "page";
  if (["portfolio", "blog"].includes(item.id) && pathname.startsWith(item.href + "/")) return "location";
  return undefined;
}

const blog: NavItem = { id: "blog", label: "Blogs", href: "/blog", available: true };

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
    href: "/products",
    available: routeAvailability.products,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    href: "/portfolio",
    available: true,
  },
  blog,
  {
    id: "company",
    label: "Company",
    href: "/company",
    available: routeAvailability.company,
  },
];

export const headerContactAction: NavItem | null = routeAvailability.contact
  ? {
      id: "contact",
      label: "Get in touch",
      href: "/contact",
      available: true,
    }
  : null;

export const footerSiteLinks: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    available: true,
  },
  {
    id: "products",
    label: "Products",
    href: "/products",
    available: routeAvailability.products,
  },
  {
    id: "company",
    label: "Company",
    href: "/company",
    available: routeAvailability.company,
  },
  blog,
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
    available: routeAvailability.contact,
  },
];

export const footerProductLinks: NavItem[] = [
  {
    id: "rwaq-meet",
    label: "Visit Rwaq Meet",
    href: siteConfig.productUrl,
    external: true,
    available: true,
  },
  {
    id: "kdeck",
    label: "Visit KDeck",
    href: siteConfig.kdeckUrl,
    external: true,
    available: true,
  },
  {
    id: "youta",
    label: "Visit Youta",
    href: siteConfig.youtaUrl,
    external: true,
    available: true,
  },
  {
    id: "rwaq-meet-support",
    label: "Rwaq Meet support",
    href: siteConfig.productSupportUrl,
    external: true,
    available: true,
  },
];

export const footerLegalLinks: NavItem[] = [
  {
    id: "privacy",
    label: "Privacy Policy",
    href: "/privacy",
    available: routeAvailability.privacy,
  },
  {
    id: "terms",
    label: "Terms of Use",
    href: "/terms",
    available: routeAvailability.terms,
  },
];

export function getAvailableLinks(items: NavItem[]): NavItem[] {
  return items.filter((item) => item.available);
}
