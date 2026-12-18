const warnedValues = new Set<string>();

function warnOnce(key: string, message: string): void {
  if (warnedValues.has(key)) {
    return;
  }
  warnedValues.add(key);
  console.warn(message);
}

function isIpv4Literal(hostname: string): boolean {
  const parts = hostname.split(".");
  if (parts.length !== 4) {
    return false;
  }
  return parts.every((part) => {
    if (!/^\d{1,3}$/.test(part)) {
      return false;
    }
    const value = Number(part);
    return value >= 0 && value <= 255;
  });
}

function isRwaqMeetHost(hostname: string): boolean {
  const normalized = hostname.toLowerCase().replace(/\.+$/, "");
  return normalized === "rwaq-meet.com" || normalized.endsWith(".rwaq-meet.com");
}

function isDisallowedSiteHost(hostname: string): boolean {
  const normalized = hostname.toLowerCase().replace(/\.+$/, "");
  if (
    normalized === "localhost" ||
    normalized.endsWith(".localhost") ||
    normalized.endsWith(".local") ||
    normalized === "0.0.0.0" ||
    normalized === "[::1]" ||
    normalized === "::1" ||
    normalized.endsWith(".vercel.app") ||
    isIpv4Literal(normalized) ||
    isRwaqMeetHost(normalized)
  ) {
    return true;
  }
  return false;
}

/**
 * Validates NEXT_PUBLIC_SITE_URL for canonical and indexing metadata.
 * Accepts only bare HTTPS origins for the company domain and rejects
 * localhost, local/preview hosts, IP literals, non-root paths, and rwaq-meet.com.
 */
export function parseSiteUrl(raw?: string | null): string | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    warnOnce(`url:${trimmed}`, `[config] Ignoring invalid NEXT_PUBLIC_SITE_URL: "${trimmed}"`);
    return null;
  }

  if (parsed.protocol !== "https:") {
    warnOnce(
      `url:${trimmed}`,
      `[config] Ignoring NEXT_PUBLIC_SITE_URL without https protocol: "${trimmed}"`
    );
    return null;
  }

  if (parsed.username || parsed.password) {
    warnOnce(
      `url:${trimmed}`,
      `[config] Ignoring NEXT_PUBLIC_SITE_URL with credentials: "${trimmed}"`
    );
    return null;
  }

  if (parsed.pathname !== "/" || parsed.search !== "" || parsed.hash !== "") {
    warnOnce(
      `url:${trimmed}`,
      `[config] Ignoring NEXT_PUBLIC_SITE_URL with non-root path, query, or hash: "${trimmed}"`
    );
    return null;
  }

  if (isDisallowedSiteHost(parsed.hostname)) {
    warnOnce(
      `url:${trimmed}`,
      `[config] Ignoring disallowed NEXT_PUBLIC_SITE_URL host: "${parsed.hostname}"`
    );
    return null;
  }

  return parsed.origin;
}

const EMAIL_PATTERN = /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}$/i;

/**
 * Validates NEXT_PUBLIC_COMPANY_CONTACT_EMAIL.
 * Rejects malformed addresses and any rwaq-meet.com inbox so the
 * product support inbox is never repurposed as a corporate contact address.
 */
export function parseContactEmail(raw?: string | null): string | null {
  if (!raw) {
    return null;
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }

  if (trimmed.length > 254 || !EMAIL_PATTERN.test(trimmed)) {
    warnOnce(
      `email:${trimmed}`,
      `[config] Ignoring invalid NEXT_PUBLIC_COMPANY_CONTACT_EMAIL: "${trimmed}"`
    );
    return null;
  }

  const atIndex = trimmed.lastIndexOf("@");
  const localPart = trimmed.slice(0, atIndex);
  const domainPart = trimmed.slice(atIndex + 1).toLowerCase();

  if (!localPart || localPart.length > 64 || domainPart.includes("..")) {
    warnOnce(
      `email:${trimmed}`,
      `[config] Ignoring invalid NEXT_PUBLIC_COMPANY_CONTACT_EMAIL: "${trimmed}"`
    );
    return null;
  }

  // Never repurpose the Rwaq Meet product support inbox as the corporate inbox.
  if (isRwaqMeetHost(domainPart)) {
    warnOnce(
      `email:${trimmed}`,
      `[config] Ignoring rwaq-meet.com address for NEXT_PUBLIC_COMPANY_CONTACT_EMAIL: "${trimmed}"`
    );
    return null;
  }

  return `${localPart}@${domainPart}`;
}
