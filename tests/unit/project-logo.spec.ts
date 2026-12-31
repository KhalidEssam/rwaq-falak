import { expect, test } from "@playwright/test";
import { mediaSelection, projectLogo } from "../../lib/cms/media";

const logo = "a2345678-1234-1234-1234-123456789abc";

test("originals, explicit removal, and private previews resolve independently", () => {
  expect(projectLogo("kdeck", null)).toBe("/portfolio/logos/kdeck.webp");
  expect(projectLogo("new-project")).toBeUndefined();
  expect(projectLogo("kdeck", "none")).toBeUndefined();
  expect(projectLogo("kdeck", logo)).toBe("/media/" + logo);
  expect(projectLogo("new-project", logo, true)).toBe("/media/" + logo + "?preview=1");
  expect(projectLogo("new-project", "https://example.org/logo")).toBeUndefined();
});

test("logos never consume gallery slots, replace covers or reorder the gallery", () => {
  const form = new URLSearchParams({ logo });
  expect(mediaSelection("portfolio", form)?.gallerySize).toBe(0);
  const gallery = Array.from({ length: 8 }, (_, i) => String(8 - i) + logo.slice(1));
  gallery.forEach((id) => form.append("image", id));
  expect(mediaSelection("portfolio", form)).toEqual({
    ids: [...gallery, logo], gallerySize: 8, logo,
  });
  form.set("logo", gallery[2]!);
  expect(mediaSelection("portfolio", form)?.ids).toEqual(gallery);
  form.set("logo", "none");
  expect(mediaSelection("portfolio", form)?.ids).toEqual(gallery);
  form.append("image", logo);
  expect(mediaSelection("portfolio", form)).toBeNull();
});

test("rejects invalid and ambiguous logo submissions", () => {
  const form = new URLSearchParams({ logo });
  expect(mediaSelection("blog", form)).toBeNull();
  expect(mediaSelection("updates", form)).toBeNull();
  form.append("logo", "none");
  expect(mediaSelection("portfolio", form)).toBeNull();
  form.set("logo", "../image.webp");
  expect(mediaSelection("portfolio", form)).toBeNull();
});
