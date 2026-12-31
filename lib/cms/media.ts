import { uuid, type Kind } from "./model";

const originals = new Set([
  "rwaq-meet-mobile",
  "target-for-engineering",
  "target-firm",
  "youta",
  "rwaq-meet",
  "kdeck",
  "zoud-wear",
  "alnawar",
]);

// Older revisions have no logo field. An explicit removal must also hide
// the bundled logo, without losing the option to restore it.
export function projectLogo(slug: string, logo?: string | null, preview = false) {
  if (logo && uuid.test(logo)) {
    return "/media/" + logo + (preview ? "?preview=1" : "");
  }
  if (!logo && originals.has(slug)) return "/portfolio/logos/" + slug + ".webp";
  return undefined;
}

export function mediaSelection(kind: Kind, form: URLSearchParams) {
  const logo = form.get("logo") || undefined;
  if (
    form.getAll("logo").length > 1 ||
    (logo && (kind !== "portfolio" || (logo !== "none" && !uuid.test(logo))))
  ) return null;

  const gallery = form.getAll("image");
  if (
    gallery.length > 8 ||
    gallery.some((id) => !uuid.test(id)) ||
    new Set(gallery).size !== gallery.length
  ) return null;

  // Fetch each asset once, keeping the gallery first and in display order.
  const ids = logo && logo !== "none" && !gallery.includes(logo)
    ? [...gallery, logo]
    : gallery;
  return { ids, gallerySize: gallery.length, logo };
}
