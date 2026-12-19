import { Detail, detailMetadata } from "@/components/Collection";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return detailMetadata("updates", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <Detail kind="updates" slug={(await params).slug} />;
}
