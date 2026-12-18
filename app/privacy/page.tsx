import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PolicyPage } from "@/components/legal/PolicyPage";
import { privacyPolicy } from "@/content/legal";
import { privacyPolicyTemplatePreview } from "@/content/legal-fixture";
import { buildPageMetadata } from "@/lib/metadata";

const isPreview =
  process.env.NODE_ENV === "development" &&
  process.env.POLICY_TEMPLATE_PREVIEW === "1";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy practices for the Rwaq Falak corporate website.",
  path: "/privacy",
  indexable: privacyPolicy !== null,
});

export default function PrivacyPage() {
  const document = privacyPolicy ?? (isPreview ? privacyPolicyTemplatePreview : null);
  if (!document) {
    notFound();
  }

  return <PolicyPage document={document} />;
}
