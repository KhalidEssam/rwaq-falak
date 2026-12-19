import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publicPosts } from "@/lib/cms/posts";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Company updates",
  description: "News and product announcements from Rwaq Falak.",
  alternates: { canonical: "/updates" },
};

export default async function Updates() {
  if (!process.env.CMS_DATABASE_URL) notFound();
  const posts = await publicPosts();
  if (!posts.length) notFound();
  return (
    <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="mb-12 text-4xl tracking-tight md:text-6xl">Company updates</h1>
      {posts.map(post => (
        <article className="border-t border-brand-border py-10 wrap-anywhere" key={post.id} id={post.id}>
          <time className="font-bold text-brand-iris" dateTime={post.published.toISOString()}>
            {post.published.toLocaleDateString("en", { dateStyle: "long", timeZone: "Africa/Cairo" })}
          </time>
          <h2 dir="auto" className="my-5 text-3xl tracking-tight md:text-4xl">{post.title}</h2>
          <p dir="auto" className="text-lg leading-relaxed whitespace-pre-wrap">{post.body}</p>
        </article>
      ))}
    </section>
  );
}
