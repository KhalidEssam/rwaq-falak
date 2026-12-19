import { isAdmin } from "@/lib/cms/auth";
import { uuid } from "@/lib/cms/model";
import { database } from "@/lib/cms/posts";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const headers = new Headers({
    "Cache-Control": "private, no-store, no-transform",
    "X-Content-Type-Options": "nosniff",
  });
  const missing = () => new Response(null, { status: 404, headers });
  if (!uuid.test(id) || !process.env.CMS_DATABASE_URL) return missing();
  const preview =
    new URL(request.url).searchParams.has("preview") && (await isAdmin());
  const [row] = await database()`
    SELECT encode(d.video, 'base64') AS video FROM cms.project_demos d
    JOIN cms.posts p ON p.id=d.project_id AND p.kind='portfolio'
    WHERE d.id=${id} AND (
      (${preview} AND p.draft->>'demo'=d.id::text)
      OR (p.published_at IS NOT NULL AND p.published->>'demo'=d.id::text)
    )
  `;
  if (!row) return missing();
  const bytes = Buffer.from(row.video, "base64");
  const size = bytes.length;
  headers.set("Content-Type", "video/mp4");
  headers.set("Accept-Ranges", "bytes");
  const range = request.headers.get("range");
  let start = 0,
    end = size - 1;
  if (range) {
    const part = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (part?.[1]) {
      start = Number(part[1]);
      if (part[2]) end = Math.min(end, Number(part[2]));
    } else if (part?.[2]) {
      start = Math.max(0, size - Number(part[2]));
    } else start = size;
    if (start > end) {
      headers.set("Content-Range", "bytes */" + size);
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  }
  headers.set("Content-Length", String(end - start + 1));
  return new Response(new Uint8Array(bytes.subarray(start, end + 1)), {
    status: range ? 206 : 200,
    headers,
  });
}
