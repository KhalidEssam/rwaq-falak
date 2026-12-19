"use client";

import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  GripVertical,
  Star,
} from "lucide-react";
import type { Entry } from "@/lib/cms/model";
import { useDirtyForm, useSubmit } from "./forms";

export function PortfolioOrder({
  projects,
  saved,
}: {
  projects: Entry[];
  saved: boolean;
}) {
  const original = [...projects].sort(
    (a, b) => (a.position ?? 0) - (b.position ?? 0),
  );
  const [rows, setRows] = useState(original);
  const [featured, setFeatured] = useState(!!original[0]?.featured);
  const [announcement, setAnnouncement] = useState("");
  const [drag, setDrag] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const form = useDirtyForm();
  const { submit, busy, error } = useSubmit();
  const dirty =
    rows.some((r, i) => r.id !== original[i]?.id) ||
    featured !== !!original[0]?.featured;
  const firstMovable = featured ? 1 : 0;

  function move(from: number, to: number) {
    const row = rows[from];
    if (!row || from === to || busy) return;
    const next = rows.slice();
    next.splice(from, 1);
    next.splice(to, 0, row);
    setRows(next);
    setAnnouncement(
      row.title + " moved to position " + (to + 1) + " of " + rows.length + ".",
    );
  }

  function stopDrag() {
    setDrag(null);
    setTarget(null);
  }

  return (
    <form
      ref={form}
      method="post"
      action="/admin/action"
      onSubmit={submit}
      data-dirty={dirty ? "yes" : undefined}
    >
      <input
        type="hidden"
        name="order"
        value={rows.map((r) => r.id).join(",")}
      />
      <input
        type="hidden"
        name="version"
        value={original[0]?.layoutVersion ?? ""}
      />
      <input type="hidden" name="featured" value={String(featured)} />
      <p className="max-w-prose">
        Drag a project or use the arrows. Feature one project to pin it first at
        full width. Drafts stay private until published.
      </p>
      <a
        href="/portfolio"
        target="_blank"
        rel="noopener"
        className="studio-link"
      >
        View live portfolio <ArrowUpRight size={16} />
      </a>
      <ol className="order-list" aria-label="Portfolio display order">
        {rows.map((row, i) => {
          const pinned = featured && i === 0;
          const movable = !busy && !pinned && rows.length - firstMovable > 1;
          return (
            <li
              key={row.id}
              data-target={target === i && drag !== i ? "yes" : undefined}
              data-pinned={pinned || undefined}
              draggable={movable}
              onDragStart={(event) => {
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", row.title);
                setDrag(i);
              }}
              onDragOver={(event) => {
                if (drag === null || !movable) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setTarget(i);
              }}
              onDrop={(event) => {
                event.preventDefault();
                if (drag !== null && movable) move(drag, i);
                stopDrag();
              }}
              onDragEnd={stopDrag}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <GripVertical
                  size={18}
                  aria-hidden
                  className={movable ? "shrink-0" : "invisible shrink-0"}
                />
                <span className="font-bold tabular-nums text-brand-iris">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 wrap-anywhere">
                  <p className="text-lg font-bold text-brand-ink">
                    {row.title}
                  </p>
                  <p className="text-sm">
                    {!row.live
                      ? "Draft"
                      : row.changed
                        ? "Unpublished edits"
                        : "Published"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={busy}
                  aria-pressed={pinned}
                  aria-label={"Feature " + row.title}
                  onClick={() => {
                    if (!pinned) move(i, 0);
                    setFeatured(!pinned);
                    setAnnouncement(
                      pinned
                        ? "Feature removed."
                        : row.title + " featured in first position.",
                    );
                  }}
                >
                  <Star size={17} fill={pinned ? "currentColor" : "none"} />
                  {pinned ? "Featured" : "Feature"}
                </button>
                <button
                  type="button"
                  aria-label={"Move " + row.title + " up"}
                  disabled={busy || i <= firstMovable}
                  onClick={() => move(i, i - 1)}
                >
                  <ArrowUp size={19} />
                </button>
                <button
                  type="button"
                  aria-label={"Move " + row.title + " down"}
                  disabled={busy || pinned || i === rows.length - 1}
                  onClick={() => move(i, i + 1)}
                >
                  <ArrowDown size={19} />
                </button>
              </div>
            </li>
          );
        })}
      </ol>
      <span className="sr-only" aria-live="polite">
        {announcement}
      </span>
      {!rows.length && (
        <p>Create a project to start arranging your portfolio.</p>
      )}
      {error}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <button
          value="reorder"
          className="studio-btn"
          disabled={!dirty || busy}
        >
          {busy ? "Saving…" : "Save order"}
        </button>
        {dirty ? (
          <button
            type="button"
            className="studio-link"
            disabled={busy}
            onClick={() => {
              setRows(original);
              setFeatured(!!original[0]?.featured);
              setAnnouncement("Saved order restored.");
            }}
          >
            Discard changes
          </button>
        ) : (
          <a href="/admin?view=portfolio" className="studio-link">
            Back to portfolio
          </a>
        )}
        {saved && !dirty && (
          <p role="status" className="font-bold text-brand-iris">
            Order saved
          </p>
        )}
      </div>
    </form>
  );
}
