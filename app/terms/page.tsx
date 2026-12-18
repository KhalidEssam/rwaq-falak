import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/legal/PolicyPage";
import { termsOfUse } from "@/content/legal";
import { termsOfUseTemplatePreview } from "@/content/legal-fixture";
import { buildPageMetadata } from "@/lib/metadata";

const isPreview =
  process.env.NODE_ENV === "development" &&
  process.env.POLICY_TEMPLATE_PREVIEW === "1";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Terms of use for the Rwaq Falak corporate website.",
  path: "/terms",
  indexable: termsOfUse !== null,
});

export default function TermsPage() {
  const document = termsOfUse ?? (isPreview ? termsOfUseTemplatePreview : null);
  if (!document) {
    notFound();
  }

  return <PolicyPage document={document} />;
}
