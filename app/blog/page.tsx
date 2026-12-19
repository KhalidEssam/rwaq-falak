import { BlogIndex, indexMetadata } from "./blog";

export const dynamic = "force-dynamic";
export const metadata = indexMetadata(false);

export default function Page() {
  return <BlogIndex arabic={false} />;
}
