import "server-only";
import { neon } from "@neondatabase/serverless";
import { cache } from "react";
import { mediaSelection } from "./media";
import {
  cleanDocument,
  isKind,
  safeLink,
  slugPattern,
  uuid,
  type Asset,
  type Details,
  type Entry,
  type Kind,
  type Post,
  type Publication,
  type Revision,
} from "./model";

export function database(timeoutMs = 12000) {
  return neon(process.env.CMS_DATABASE_URL!, {
    fetchOptions: { cache: "no-store", signal: AbortSignal.timeout(timeoutMs) },
  });
}

export async function library(edit?: string) {
  const sql = database();
  const entries = (await sql`
    SELECT id,kind,title,slug,updated_at::text AS updated,published_at IS NOT NULL AS live,
      (title,body,draft) IS DISTINCT FROM (published_title,published_body,published) AS changed,
      array_position(layout.projects,id) AS position,
      layout.feature_first AND layout.projects[1]=id AS featured,
      layout.version AS "layoutVersion"
    FROM cms.posts LEFT JOIN cms.portfolio_layout layout ON kind='portfolio'
    ORDER BY updated_at DESC
  `) as Entry[];
  const entry = entries.find((e) => e.id === edit);
  const [assets, history, rows] = await Promise.all([
    sql`SELECT id,alt FROM cms.media ORDER BY created_at DESC`,
    sql`SELECT post_id,revision,event,title,created_at::text AS created FROM cms.history
        WHERE (${entry?.id ?? null}::uuid IS NULL OR post_id=${entry?.id ?? null})
        ORDER BY created_at DESC LIMIT 100`,
    entry
      ? sql`SELECT title,body,revision,draft,published_at IS NOT NULL AS live,
      (title,body,draft) IS DISTINCT FROM (published_title,published_body,published) AS changed
      FROM cms.posts WHERE id=${entry.id}`
      : [],
  ]);
  return {
    entries,
    assets: assets as Asset[],
    history: history as Revision[],
    current: entry ? ({ ...entry, ...rows[0] } as Post) : undefined,
  };
}

export const publications = cache(async (kind: Kind, slug?: string) => {
  if (
    !process.env.CMS_DATABASE_URL ||
    (slug !== undefined && (!slugPattern.test(slug) || slug.length > 80))
  )
    return [];
  const sql = database();
  return (await sql`
    SELECT id,kind,slug,published_title AS title,published_body AS body,
      coalesce(published,'{}') AS data,published_at::text AS published,
      layout.feature_first AND layout.projects[1]=id AS featured
    FROM cms.posts LEFT JOIN cms.portfolio_layout layout ON kind='portfolio'
    WHERE published_at IS NOT NULL AND kind=${kind}
      AND (${slug ?? null}::text IS NULL OR slug=${slug ?? null})
    ORDER BY array_position(layout.projects,id), published_at DESC
  `) as Publication[];
});

// Keep the optional homepage strip independent of case study bodies and media.
export async function portfolioLinks() {
  if (!process.env.CMS_DATABASE_URL) return [];
  try {
    return (await database(2500)`
      SELECT slug, published_title AS title, published->>'logo' AS logo
      FROM cms.posts LEFT JOIN cms.portfolio_layout layout ON kind='portfolio'
      WHERE kind='portfolio' AND published_at IS NOT NULL
      ORDER BY array_position(layout.projects,id), published_at DESC
    `) as (Pick<Publication, "slug" | "title"> & { logo: string | null })[];
  } catch {
    console.warn("Homepage portfolio links unavailable");
    return [];
  }
}

// Lists and language switches only need the published card, never the full editor document.
export const blogCards = cache(async () => {
  if (!process.env.CMS_DATABASE_URL) return [];
  return (await database()`
    SELECT slug,published_title AS title,published_at::text AS published,
      published->>'summary' AS summary,published->'images'->0 AS cover
    FROM cms.posts WHERE kind='blog' AND published_at IS NOT NULL
      AND coalesce(published->>'hidden','false') <> 'true'
    ORDER BY published_at DESC,slug
  `) as (Pick<Publication,"slug"|"title"|"published"> & {summary?: string; cover?: Asset})[];
});

export async function savePortfolioLayout(data: URLSearchParams) {
  const ids = data.get("order")?.split(",") ?? [];
  const version = Number(data.get("version"));
  const featured = data.get("featured");
  if (
    !Number.isSafeInteger(version) ||
    version < 1 ||
    !ids.length ||
    ids.some((id) => !uuid.test(id)) ||
    new Set(ids).size !== ids.length ||
    (featured !== "true" && featured !== "false")
  )
    return 400;

  // Save only a permutation of the current projects. Another save or a new
  // project invalidates a stale tab without changing any article snapshots.
  const [row] = await database()`
    UPDATE cms.portfolio_layout
    SET projects=${ids}::uuid[], feature_first=${featured === "true"}, version=version+1
    WHERE version=${version} AND cardinality(projects)=${ids.length}
      AND projects @> ${ids}::uuid[]
    RETURNING version
  `;
  return row ? 200 : 409;
}

export async function publicPaths() {
  if (!process.env.CMS_DATABASE_URL) return [];
  return (await database()`SELECT kind,slug FROM cms.posts WHERE published_at IS NOT NULL
    AND coalesce(published->>'hidden','false') <> 'true'`) as Pick<
    Publication,
    "kind" | "slug"
  >[];
}

export async function writePost(action: string, data: URLSearchParams) {
  const field = (s: string) => data.get(s)?.trim() ?? "";
  const id = field("id");
  const revision = Number(field("revision"));
  const sql = database();
  if (id && (!uuid.test(id) || !Number.isSafeInteger(revision) || revision < 1))
    return null;
  if (action === "withdraw" && id) {
    const [post] = await sql`
      UPDATE cms.posts SET published_at=NULL, published_title=NULL, published_body=NULL, published=NULL,
        revision=revision+1, updated_at=now(), event='withdraw'
      WHERE id=${id} AND revision=${revision} AND published_at IS NOT NULL RETURNING id
    `;
    return post?.id;
  }
  if (action === "restore" && id && /^\d{1,9}$/.test(field("version"))) {
    const [post] = await sql`
      UPDATE cms.posts p SET title=h.title,body=h.body,draft=h.draft,updated_at=now(),
        revision=p.revision+1,event='restore' FROM cms.history h
      WHERE p.id=${id} AND p.revision=${revision} AND h.post_id=p.id AND h.revision=${field("version")}
      RETURNING p.id
    `;
    return post?.id;
  }
  const kind = field("kind"),
    title = field("title"),
    slug = field("slug");
  if (
    !isKind(kind) ||
    (kind === "blog" && slug === "ar") ||
    !title ||
    title.length > 160 ||
    !slugPattern.test(slug) ||
    slug.length > 80 ||
    !["publish", "save"].includes(action) ||
    (!id && action !== "save")
  )
    return null;
  let cleaned;
  try {
    cleaned = cleanDocument(JSON.parse(field("doc")));
  } catch {
    return null;
  }
  const { doc, body } = cleaned;
  if (!body || body.length > 20000) return null;
  const summary = field("summary"),
    seo = field("seo"),
    description = field("description");
  const role = field("role"),
    website = field("website");
  if (
    summary.length > 300 ||
    seo.length > 80 ||
    description.length > 180 ||
    role.length > 100 ||
    (website && !safeLink(website))
  )
    return null;
  const selection = mediaSelection(kind, data);
  if (!selection) return null;
  const { ids, gallerySize, logo } = selection;
  const media = ids.length
    ? ((await sql`SELECT id,alt FROM cms.media
    WHERE id=ANY(${ids}::uuid[]) ORDER BY array_position(${ids}::uuid[],id)`) as Asset[])
    : [];
  if (media.length !== ids.length) return null;
  const images = media.slice(0, gallerySize);
  const details: Details = {
    doc,
    summary,
    seo,
    description,
    hidden: data.has("hidden"),
    role,
    website,
    images,
    logo,
  };
  // Keep the server-managed clip across saves. A form cannot attach another project's video.
  if (kind === "portfolio" && id) {
    const [row] =
      await sql`SELECT draft->>'demo' AS demo, draft->>'logo' AS logo
        FROM cms.posts WHERE id=${id} AND revision=${revision}`;
    if (row?.demo) details.demo = row.demo;
    if (!data.has("logo") && row?.logo) details.logo = row.logo;
  }
  const draft = JSON.stringify(details);
  const publish = action === "publish";
  if (publish && kind === "portfolio" && !images.length) return null;
  if (!id) {
    const [post] = await sql`INSERT INTO cms.posts (kind,slug,title,body,draft)
      VALUES (${kind},${slug},${title},${body},${draft}::jsonb) RETURNING id`;
    return post?.id;
  }
  const [post] = await sql`
    UPDATE cms.posts SET title=${title}, body=${body}, draft=${draft}::jsonb,
      updated_at=now(), revision=revision+1, event=${action},
      published_at=CASE WHEN ${publish} THEN now() ELSE published_at END,
      published_title=CASE WHEN ${publish} THEN ${title} ELSE published_title END,
      published_body=CASE WHEN ${publish} THEN ${body} ELSE published_body END,
      published=CASE WHEN ${publish} THEN ${draft}::jsonb ELSE published END
    WHERE id=${id} AND revision=${revision} AND kind=${kind} AND slug=${slug} RETURNING id
  `;
  return post?.id;
}
