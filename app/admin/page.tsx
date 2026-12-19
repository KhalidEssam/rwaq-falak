import type { Metadata } from "next";
import { LockKeyhole } from "lucide-react";
import { configured, isAdmin } from "@/lib/cms/auth";
import { library } from "@/lib/cms/posts";
import { SignIn } from "./forms";
import { Studio } from "./studio";
import "./studio.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Content studio",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function loadEditor(edit?: string) {
  try {
    return (await isAdmin()) ? await library(edit) : null;
  } catch {
    return "unavailable";
  }
}

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<{
    edit?: string;
    done?: string;
    view?: string;
    create?: string;
  }>;
}) {
  const { edit, done, view, create } = await searchParams;
  const result = await loadEditor(edit);
  if (!result || result === "unavailable") {
    return (
      <section className="mx-auto max-w-lg px-5 py-16 md:py-24">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand-border bg-brand-surface p-6 sm:p-10">
          <div
            className="absolute -top-28 -right-24 size-52 rounded-full border-[28px] border-brand-apricot"
            aria-hidden
          />
          <div className="mb-8 grid size-12 place-items-center rounded-2xl bg-brand-lilac text-brand-iris">
            <LockKeyhole size={22} />
          </div>
          <h1 className="text-4xl tracking-tight">Content studio</h1>
          {configured() && !result ? (
            <>
              <p className="mt-3">Sign in to manage Rwaq Falak updates.</p>
              <SignIn />
            </>
          ) : (
            <p role="status" className="mt-3">
              Sign-in is temporarily unavailable. Please try again later.
            </p>
          )}
        </div>
      </section>
    );
  }
  return <Studio {...result} view={view} create={create} done={done} />;
}
