import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/cms/auth";
import { uuid, type Post } from "@/lib/cms/model";
import { database } from "@/lib/cms/posts";
import { CaseStudy, Portfolio } from "@/components/portfolio/Portfolio";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Private portfolio preview",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function Preview({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ view?: string }>;
}) {
  if (!(await isAdmin())) redirect("/admin");
  const { id } = await params;
  if (!uuid.test(id)) notFound();
  const [post] = (await database()`
    SELECT id,title,kind,slug,body,draft,revision FROM cms.posts WHERE id=${id} AND kind='portfolio'
  `) as Pick<
    Post,
    "id" | "title" | "kind" | "slug" | "body" | "draft" | "revision"
  >[];
  if (!post) notFound();
  const project = { ...post, data: post.draft };
  const detail = (await searchParams).view === "project";
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-6 bg-brand-lilac px-5 py-1 text-sm font-semibold text-brand-ink">
        <span>Private preview · v{post.revision}</span>
        <a
          className="inline-flex min-h-11 items-center underline"
          href={"/admin?edit=" + id}
        >
          Edit project
        </a>
        <a
          className="inline-flex min-h-11 items-center underline"
          href={"/admin/preview/" + id + (detail ? "" : "?view=project")}
        >
          {detail ? "Portfolio" : "Case study"}
        </a>
      </div>
      {detail ? (
        <CaseStudy project={project} preview />
      ) : (
        <Portfolio projects={[project]} preview />
      )}
    </>
  );
}
