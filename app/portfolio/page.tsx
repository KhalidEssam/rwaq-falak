import { Collection, collectionMetadata } from "@/components/Collection";

export const dynamic = "force-dynamic";
export const metadata = collectionMetadata("portfolio");

export default function Page() {
  return <Collection kind="portfolio" />;
}
