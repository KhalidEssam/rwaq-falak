import { isAdmin } from "@/lib/cms/auth";
import { uuid } from "@/lib/cms/model";
import { database } from "@/lib/cms/posts";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  };
  const missing = () => new Response(null, { status: 404, headers });
  if (!uuid.test(id) || !process.env.CMS_DATABASE_URL) return missing();
  const preview =
    new URL(request.url).searchParams.has("preview") && (await isAdmin());
  const [row] = await database()`
    SELECT encode(image,'base64') AS image FROM cms.media WHERE id=${id}
    AND (${preview} OR EXISTS (
      SELECT 1 FROM cms.posts WHERE published_at IS NOT NULL AND (
        published->'images' @> ${JSON.stringify([{ id }])}::jsonb
        OR (kind='portfolio' AND published->>'logo'=${id})
      )
    ))
  `;
  if (!row) return missing();
  return new Response(new Uint8Array(Buffer.from(row.image, "base64")), {
    headers: {
      ...headers,
      "Content-Type": "image/webp",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
