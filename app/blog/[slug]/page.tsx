import { BlogArticle, articleMetadata } from "../blog";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  return articleMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <BlogArticle slug={(await params).slug} />;
}
