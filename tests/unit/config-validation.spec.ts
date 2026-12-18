import { expect, test } from "@playwright/test";
import { parseContactEmail, parseSiteUrl } from "../../lib/config-validation";

test.describe("config validation", () => {
  test("parseSiteUrl accepts bare HTTPS company origins and strips trailing slash", () => {
    expect(parseSiteUrl("https://www.example.com")).toBe(
      "https://www.example.com"
    );
    expect(parseSiteUrl("  https://example.com/  ")).toBe(
      "https://example.com"
    );
  });

  test("parseSiteUrl rejects insecure, local, preview, path, and rwaq-meet.com URLs", () => {
    expect(parseSiteUrl(undefined)).toBeNull();
    expect(parseSiteUrl("")).toBeNull();
    expect(parseSiteUrl("not-a-url")).toBeNull();
    expect(parseSiteUrl("http://www.example.com")).toBeNull();
    expect(parseSiteUrl("https://localhost:3000")).toBeNull();
    expect(parseSiteUrl("https://app.localhost")).toBeNull();
    expect(parseSiteUrl("https://my-mac.local")).toBeNull();
    expect(parseSiteUrl("https://127.0.0.1")).toBeNull();
    expect(parseSiteUrl("https://0.0.0.0")).toBeNull();
    expect(parseSiteUrl("https://[::1]")).toBeNull();
    expect(parseSiteUrl("https://rwaq-meet.com")).toBeNull();
    expect(parseSiteUrl("https://www.rwaq-meet.com")).toBeNull();
    expect(parseSiteUrl("https://rwaq-falak.vercel.app")).toBeNull();
    expect(parseSiteUrl("https://rwaq-falak.preview.workers.dev")).toBeNull();
    expect(parseSiteUrl("https://preview.rwaq-falak.pages.dev")).toBeNull();
    expect(parseSiteUrl("https://[2001:db8::1]")).toBeNull();
    expect(parseSiteUrl("https://rwaq.app:8796")).toBeNull();
    expect(parseSiteUrl("https://rwaq.app")).toBe("https://rwaq.app");
    expect(parseSiteUrl("https://www.example.com/company")).toBeNull();
    expect(parseSiteUrl("https://www.example.com/?ref=test")).toBeNull();
    expect(parseSiteUrl("https://www.example.com/#section")).toBeNull();
  });

  test("parseContactEmail accepts valid corporate emails and normalizes domain case", () => {
    expect(parseContactEmail("enquiries@example.com")).toBe(
      "enquiries@example.com"
    );
    expect(parseContactEmail("  Contact@Example.COM ")).toBe(
      "Contact@example.com"
    );
  });

  test("parseContactEmail rejects empty, malformed, and rwaq-meet.com emails", () => {
    expect(parseContactEmail(undefined)).toBeNull();
    expect(parseContactEmail("")).toBeNull();
    expect(parseContactEmail("not-an-email")).toBeNull();
    expect(parseContactEmail("bad email@example.com")).toBeNull();
    expect(parseContactEmail("info@rwaq.app?subject=bad.com")).toBeNull();
    expect(parseContactEmail("info@-rwaq.app")).toBeNull();
    expect(parseContactEmail("info@rwaq.app")).toBe("info@rwaq.app");
    expect(parseContactEmail("support@rwaq-meet.com")).toBeNull();
    expect(parseContactEmail("help@mail.rwaq-meet.com")).toBeNull();
  });
});
