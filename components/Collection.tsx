import Image from "next/image";
import { notFound } from "next/navigation";
import { publications } from "@/lib/cms/posts";
import { date, sections, type Kind } from "@/lib/cms/model";
import { buildPageMetadata } from "@/lib/metadata";
import { PublicationBody } from "./Publication";
import { CaseStudy, Portfolio } from "./portfolio/Portfolio";

const headings = {
  blog: "Blog",
  portfolio: "Project portfolio",
  updates: "Company updates",
};
export function collectionMetadata(kind: Kind) {
  return buildPageMetadata({
    title: headings[kind],
    path: "/" + kind,
    description: {
      blog: "Articles from the team at Rwaq Falak.",
      portfolio: "Explore software and services developed by Rwaq Falak.",
      updates: "News and product announcements from Rwaq Falak.",
    }[kind],
  });
}

export async function Collection({ kind }: { kind: Kind }) {
  const rows = await publications(kind);
  if (kind === "portfolio") return <Portfolio projects={rows} />;
  if (!rows.length) notFound();
  return (
    <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <h1 className="mb-12 text-4xl tracking-tight md:text-6xl">
        {headings[kind]}
      </h1>
      <div
        className={
          kind === "updates"
            ? "max-w-3xl"
            : "grid gap-x-10 gap-y-12 md:grid-cols-2"
        }
      >
        {rows.map((row) => {
          const cover = row.data.images?.[0];
          return (
            <article
              key={row.id}
              id={row.id}
              className="min-w-0 border-t border-brand-border py-7 wrap-anywhere"
            >
              <a href={`/${kind}/${row.slug}`} className="group block">
                {cover && kind !== "updates" && (
                  <Image
                    unoptimized
                    width={900}
                    height={540}
                    alt={cover.alt}
                    src={"/media/" + cover.id}
                    className="mb-6 aspect-[5/3] w-full rounded-2xl bg-brand-surface object-contain"
                  />
                )}
                <p className="font-bold text-brand-iris">
                  {date(row.published)}
                </p>
                <h2
                  className="my-3 text-3xl tracking-tight group-hover:underline"
                  dir="auto"
                >
                  {row.title}
                </h2>
                {kind !== "updates" && (
                  <p dir="auto">{row.data.summary || row.body.slice(0, 180)}</p>
                )}
              </a>
              {kind === "updates" && (
                <PublicationBody data={row.data} body={row.body} />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export async function detailMetadata(kind: Kind, slug: string) {
  const [row] = await publications(kind, slug);
  if (!row) notFound();
  const meta = buildPageMetadata({
    title: row.data.seo || row.title,
    path: `/${kind}/${slug}`,
    description:
      row.data.description || row.data.summary || row.body.slice(0, 160),
    indexable: !row.data.hidden,
  });
  const cover = row.data.images?.[0];
  if (cover && !row.data.hidden) {
    const images = [{ url: "/media/" + cover.id, alt: cover.alt }];
    meta.openGraph = { ...meta.openGraph, images };
    meta.twitter = { ...meta.twitter, images };
  }
  return meta;
}

export async function Detail({ kind, slug }: { kind: Kind; slug: string }) {
  const [row] = await publications(kind, slug);
  if (!row) notFound();
  if (kind === "portfolio") return <CaseStudy project={row} />;
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 wrap-anywhere md:py-24">
      <a className="font-semibold text-brand-iris underline" href={"/" + kind}>
        ← {sections[kind][0]}
      </a>
      <h1 dir="auto" className="mt-8 mb-5 text-4xl tracking-tight md:text-6xl">
        {row.title}
      </h1>
      <time dateTime={new Date(row.published).toISOString()}>
        {date(row.published)}
      </time>
      <PublicationBody data={row.data} body={row.body} />
    </article>
  );
}
