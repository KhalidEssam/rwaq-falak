import type { Metadata } from "next";
import { LockKeyhole, Plus } from "lucide-react";
import { configured, isAdmin } from "@/lib/cms/auth";
import { editorPosts } from "@/lib/cms/posts";
import { Editor, SignIn, SignOut } from "./forms";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Content studio",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function loadEditor(edit?: string) {
  try {
    return await isAdmin() ? await editorPosts(edit) : null;
  } catch {
    return "unavailable";
  }
}

export default async function Admin({ searchParams }: {
  searchParams: Promise<{ edit?: string; done?: string }>;
}) {
  const { edit, done } = await searchParams;
  const result = await loadEditor(edit);
  if (!result || result === "unavailable") {
    return (
      <section className="mx-auto max-w-lg px-5 py-16 md:py-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-border bg-brand-surface p-6 sm:p-10">
          <div className="absolute -top-28 -right-24 size-52 rounded-full border-[28px] border-brand-apricot" aria-hidden />
          <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-brand-lilac text-brand-iris"><LockKeyhole size={22} /></div>
          <h1 className="text-4xl tracking-tight">Content studio</h1>
          {configured() && !result ? <>
            <p className="mt-3">Sign in to manage Rwaq Falak updates.</p>
            <SignIn />
          </> : <p role="status" className="mt-3">Sign-in is temporarily unavailable. Please try again later.</p>}
        </div>
      </section>
    );
  }
  const { current, posts } = result;
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-10 md:py-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl tracking-tight sm:text-5xl">Company updates</h1>
        <SignOut />
      </div>
      <div className="grid items-start gap-8 md:grid-cols-[17rem_1fr]">
        <aside className="rounded-3xl bg-brand-surface p-4">
          <a className="flex items-center gap-2 p-3 font-bold text-brand-iris" href="/admin"><Plus size={18} /> New update</a>
          <ul className="mt-2 max-h-80 overflow-auto md:max-h-[32rem]">
            {posts.map(post => <li key={post.id}>
              <a href={`/admin?edit=${post.id}`} aria-current={post.id === edit ? "page" : undefined}
                className="block rounded-xl p-3 hover:bg-white aria-current:bg-brand-lilac">
                <span dir="auto" className="block font-bold wrap-anywhere text-brand-ink">{post.title}</span>
                <span className="text-sm">{post.live ? "Published" : "Draft"}</span>
              </a>
            </li>)}
          </ul>
          {posts.some(p => p.live) && <a href="/updates" className="block p-3 font-semibold text-brand-iris underline">View public updates</a>}
        </aside>
        <div className="min-w-0 rounded-3xl border border-brand-border p-5 sm:p-8">
          <h2 className="mb-5 text-2xl">{!current ? "New update" : !current.live ? "Draft" :
            current.changed ? "Published with unpublished edits" : "Published"}</h2>
          {current && done && <p role="status" className="mb-4 font-semibold text-brand-iris">
            {done === "save" ? "Draft saved." : done === "publish" ? "Update published." : done === "withdraw" ? "Update unpublished." : ""}
          </p>}
          <Editor post={current} />
        </div>
      </div>
    </section>
  );
}
