"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Files,
  FolderOpen,
  History,
  Images,
  ListOrdered,
  Newspaper,
  Plus,
  Search,
  SquarePen,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  date,
  isKind,
  sections,
  type Entry,
  type Kind,
  type Post,
  type Revision,
  type Asset,
} from "@/lib/cms/model";
import { SignOut, useSubmit } from "./forms";
import { Media } from "./media";
import { PortfolioOrder } from "./portfolio-order";

const Composer = dynamic(() => import("./composer"), {
  loading: () => <p role="status">Opening editor…</p>,
});
const nav = {
  all: ["All content", Files],
  updates: ["Updates", Newspaper],
  blog: ["Blog", SquarePen],
  portfolio: ["Portfolio", FolderOpen],
  media: ["Media", Images],
  history: ["History", History],
} as const;
const events: Record<string, string> = {
  save: "Draft saved",
  publish: "Published",
  withdraw: "Unpublished",
  restore: "Draft restored",
  import: "Imported",
};
const status = (e: Entry) =>
  !e.live ? "Draft" : e.changed ? "Unpublished edits" : "Published";

export function Timeline({
  history,
  post,
}: {
  history: Revision[];
  post?: Post;
}) {
  const { submit, busy, error } = useSubmit();
  return (
    <>
      {error}
      <ol>
        {history.map((row) => (
          <li key={row.post_id + row.revision} className="studio-row">
            <div className="min-w-0 flex-1">
              <a
                className="font-bold text-brand-ink wrap-anywhere"
                href={"/admin?edit=" + row.post_id}
              >
                {row.title}
              </a>
              <p className="text-sm">
                {events[row.event]} · v{row.revision} · {date(row.created)} ·{" "}
                {new Date(row.created).toLocaleTimeString("en-GB", {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "Africa/Cairo",
                })}
              </p>
            </div>
            {post && row.revision !== post.revision && (
              <form onSubmit={submit} method="post" action="/admin/action">
                <input type="hidden" name="id" value={post.id} />
                <input type="hidden" name="revision" value={post.revision} />
                <input type="hidden" name="version" value={row.revision} />
                <button className="studio-link" value="restore" disabled={busy}>
                  Restore v{row.revision}
                </button>
              </form>
            )}
          </li>
        ))}
      </ol>
      {!history.length && (
        <p className="py-8">Your first save will appear here.</p>
      )}
    </>
  );
}

function Library({ entries, kind }: { entries: Entry[]; kind?: Kind }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("");
  const rows = entries.filter(
    (e) =>
      (!kind || e.kind === kind) &&
      (!filter || status(e) === filter) &&
      (e.title + " " + e.slug).toLowerCase().includes(q.trim().toLowerCase()),
  );
  if (kind === "portfolio")
    rows.sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  return (
    <>
      <div className="mb-7 flex flex-wrap gap-3">
        <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-brand-border px-4 focus-within:border-brand-iris">
          <Search size={18} />
          <input
            className="h-12 min-w-0 flex-1 outline-none"
            type="search"
            aria-label="Search content"
            placeholder="Search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
        <select
          className="rounded-xl border border-brand-border px-3 py-2"
          aria-label="Publication status"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="">All statuses</option>
          {["Draft", "Unpublished edits", "Published"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      {rows.length ? (
        <ul>
          {rows.map((row) => (
            <li key={row.id}>
              <a className="studio-row" href={"/admin?edit=" + row.id}>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl wrap-anywhere">{row.title}</h2>
                  <p className="text-sm">
                    {row.featured && "Featured · "}
                    {sections[row.kind][1]} · Edited {date(row.updated)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-brand-ink">
                  {status(row)}
                </span>
                <ChevronRight size={18} />
              </a>
            </li>
          ))}
        </ul>
      ) : q || filter ? (
        <p role="status">No results. Try a different title or status.</p>
      ) : (
        <div className="studio-empty">
          <div className="relative z-10 max-w-sm">
            <h2 className="text-3xl tracking-tight">
              {kind === "portfolio"
                ? "Show your work"
                : kind === "blog"
                  ? "Write your first article"
                  : "Start with a draft"}
            </h2>
            <p className="mt-3 mb-6">
              {kind === "portfolio"
                ? "Pair project screenshots with the problem you solved and what changed for your customer."
                : "Save your work privately, preview it and publish when you’re ready."}
            </p>
            <div className="flex flex-wrap gap-x-6">
              {(kind ? [kind] : (Object.keys(sections) as Kind[])).map((k) => (
                <a key={k} className="studio-link" href={"/admin?create=" + k}>
                  New {sections[k][1].toLowerCase()} <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Studio({
  entries,
  history,
  assets,
  current,
  view,
  create,
  done,
}: {
  entries: Entry[];
  history: Revision[];
  assets: Asset[];
  current?: Post;
  view?: string;
  create?: string;
  done?: string;
}) {
  const writing = current?.kind ?? (isKind(create) ? create : undefined);
  const ordering = !writing && view === "order";
  const active =
    writing ||
    (ordering
      ? "portfolio"
      : view === "history" || view === "media" || isKind(view)
        ? view
        : "all");
  const kind = isKind(active) ? active : undefined;
  return (
    <div className="studio">
      <aside className="studio-side">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            prefetch={false}
            target="_blank"
            aria-label="Visit Rwaq Falak"
          >
            <BrandLogo className="w-36" />
          </Link>
          <div className="lg:hidden">
            <SignOut />
          </div>
        </div>
        <nav aria-label="Content studio">
          {Object.entries(nav).map(([key, [label, Icon]]) => (
            <a
              key={key}
              aria-current={key === active ? "page" : undefined}
              href={"/admin?view=" + key}
            >
              <Icon size={18} />
              {label}
              {isKind(key) && (
                <span className="ml-auto text-sm tabular-nums">
                  {entries.filter((e) => e.kind === key).length}
                </span>
              )}
            </a>
          ))}
        </nav>
        <div className="mt-auto hidden lg:block">
          <a className="studio-link" href="/" target="_blank" rel="noopener">
            View website <ArrowUpRight size={16} />
          </a>
          <SignOut />
        </div>
      </aside>
      <section className="studio-main">
        <div className="mb-9 flex flex-wrap items-center justify-between gap-5">
          <div>
            <p className="mb-2 font-semibold text-brand-iris">Content studio</p>
            <h1 className="text-4xl tracking-tight">
              {ordering
                ? "Reorder projects"
                : writing
                  ? (current ? "Edit " : "New ") +
                    sections[writing][1].toLowerCase()
                  : nav[active][0]}
            </h1>
          </div>
          {!writing && !ordering && kind && (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {kind === "portfolio" &&
                entries.some((e) => e.kind === "portfolio") && (
                  <a className="studio-link" href="/admin?view=order">
                    <ListOrdered size={18} /> Reorder projects
                  </a>
                )}
              <a className="studio-btn" href={"/admin?create=" + kind}>
                <Plus size={18} /> New {sections[kind][1].toLowerCase()}
              </a>
            </div>
          )}
          {active === "all" && (
            <details className="relative">
              <summary className="studio-btn">
                <Plus size={18} /> Create
              </summary>
              <div className="absolute right-0 z-20 mt-2 grid w-48 rounded-2xl border border-brand-border bg-white p-4">
                {Object.entries(sections).map(([k, [, name]]) => (
                  <a
                    className="studio-link"
                    key={k}
                    href={"/admin?create=" + k}
                  >
                    {name}
                  </a>
                ))}
              </div>
            </details>
          )}
        </div>
        {done && current && Object.hasOwn(events, done) && (
          <p className="mb-6 font-bold text-brand-iris" role="status">
            {events[done]} · v{current.revision}
          </p>
        )}
        {ordering ? (
          <PortfolioOrder
            projects={entries.filter((e) => e.kind === "portfolio")}
            saved={done === "reorder"}
          />
        ) : writing ? (
          <>
            <Composer kind={writing} post={current} assets={assets} />
            {current && (
              <details className="mt-10">
                <summary className="studio-link">
                  <History size={18} /> Revision history
                </summary>
                <Timeline history={history} post={current} />
              </details>
            )}
          </>
        ) : active === "history" ? (
          <Timeline history={history} />
        ) : active === "media" ? (
          <Media assets={assets} />
        ) : (
          <Library entries={entries} kind={kind} />
        )}
      </section>
    </div>
  );
}
