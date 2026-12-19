import "server-only";
import { neon } from "@neondatabase/serverless";

function database() {
  return neon(process.env.CMS_DATABASE_URL!, {
    fetchOptions: { cache: "no-store", signal: AbortSignal.timeout(12000) },
  });
}

export type Post = {
  id: string;
  title: string;
  body: string;
  revision: number;
  live: boolean;
  changed: boolean;
};

export async function editorPosts(edit?: string) {
  const sql = database();
  const posts = await sql`
    SELECT id, title, published_at IS NOT NULL AS live
    FROM cms.posts ORDER BY updated_at DESC
  ` as Pick<Post, "id" | "title" | "live">[];
  if (!edit || !posts.some(p => p.id === edit)) return { posts };
  const [current] = await sql`
    SELECT id, title, body, revision, published_at IS NOT NULL AS live,
      (title, body) IS DISTINCT FROM (published_title, published_body) AS changed
    FROM cms.posts WHERE id = ${edit}
  ` as Post[];
  return { posts, current };
}

export async function publicPosts() {
  const sql = database();
  return await sql`
    SELECT id, published_title AS title, published_body AS body, published_at AS published
    FROM cms.posts WHERE published_at IS NOT NULL ORDER BY published_at DESC
  ` as { id: string; title: string; body: string; published: Date }[];
}

export async function writePost(action: string, data: URLSearchParams) {
  const id = data.get("id");
  const revision = Number(data.get("revision"));
  const title = data.get("title")?.trim();
  const body = data.get("body")?.trim();
  const sql = database();
  if (id && (!/^[a-f0-9]{8}(-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(id) ||
    !Number.isSafeInteger(revision) || revision < 1)) return null;

  if (action === "withdraw" && id) {
    const [post] = await sql`
      UPDATE cms.posts SET published_at = NULL, published_title = NULL, published_body = NULL,
        revision = revision + 1, updated_at = now()
      WHERE id = ${id} AND revision = ${revision} AND published_at IS NOT NULL RETURNING id
    `;
    return post?.id;
  }
  if (!title || title.length > 160 || !body || body.length > 20000) return null;
  if (!id && action === "save") {
    const [post] = await sql`
      INSERT INTO cms.posts (title, body) VALUES (${title}, ${body}) RETURNING id
    `;
    return post?.id;
  }
  if (!id || (action !== "save" && action !== "publish")) return null;
  const publish = action === "publish";
  const [post] = await sql`
    UPDATE cms.posts SET title = ${title}, body = ${body}, updated_at = now(),
      revision = revision + 1,
      published_at = CASE WHEN ${publish} THEN now() ELSE published_at END,
      published_title = CASE WHEN ${publish} THEN ${title} ELSE published_title END,
      published_body = CASE WHEN ${publish} THEN ${body} ELSE published_body END
    WHERE id = ${id} AND revision = ${revision} RETURNING id
  `;
  return post?.id;
}
