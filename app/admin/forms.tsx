"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LogOut } from "lucide-react";
import type { Post } from "@/lib/cms/posts";

const field = "mt-2 block w-full rounded-xl border border-brand-outline bg-white p-3.5 text-base font-medium text-brand-ink outline-brand-iris";
const button = "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-ink px-6 font-bold text-white transition-colors hover:bg-brand-iris disabled:cursor-wait disabled:opacity-60";
const secondary = "inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-brand-iris hover:underline";

function useSubmit() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;
    const action = submitter?.value;
    if (!action) return;
    if (action === "withdraw" && !window.confirm("Remove this update from the public page? Only the last saved draft will be kept.")) return;
    const data = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) => data.set(key, String(value)));
    data.set("action", action);
    setError("");
    setBusy(true);
    try {
      const result = await fetch("/admin/action", { method: "POST", body: data });
      if (result.ok) {
        if (action === "request") {
          setChecking(true);
          return;
        }
        const { id } = await result.json();
        window.location.replace(id ? `/admin?edit=${id}&done=${action}` : "/admin");
      } else if (result.status === 401) {
        setError(action === "verify" ? "That code is invalid or expired. Try again." : "Please sign in again in another tab, then retry.");
      } else if (result.status === 409) {
        setError("This update changed in another tab. Copy your edits and reload the latest version.");
      } else if (result.status === 400) {
        setError("Enter a title and some text before saving.");
      } else {
        setError("We couldn’t complete that request. Wait a minute and try again.");
      }
    } catch {
      setError("Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  return { submit, busy, checking, setChecking, error: error && <p className="font-medium text-red-800" role="alert">{error}</p> };
}

export function SignIn() {
  const { submit, busy, error, checking, setChecking } = useSubmit();
  return (
    <form method="post" action="/admin/action" onSubmit={submit} className="mt-6 space-y-5">
      <label className="block font-bold text-brand-ink">Administrator email
        <input className={field} type="email" autoComplete="email" name="email" required
          readOnly={checking} maxLength={254} placeholder="you@company.com" />
      </label>
      {checking && (
        <div className="space-y-4">
          <p role="status">If you have access, check your inbox and spam folder for a six-digit code.</p>
          <label className="block font-bold text-brand-ink">Sign-in code
            <input className={field} name="code" inputMode="numeric" autoComplete="one-time-code"
              pattern="[0-9]{6}" maxLength={6} required />
          </label>
        </div>
      )}
      {error}
      <button disabled={busy} className={button + " w-full"} value={checking ? "verify" : "request"}>
        {busy ? "Please wait…" : checking ? "Sign in" : "Send sign-in code"} <ArrowRight size={18} />
      </button>
      {checking && <button className={secondary} type="button" onClick={() => setChecking(false)}>Request another code</button>}
    </form>
  );
}

export function SignOut() {
  const { submit, busy, error } = useSubmit();
  return (
    <form method="post" action="/admin/action" onSubmit={submit}>
      <button className={secondary} disabled={busy} value="logout"><LogOut size={17} /> Sign out</button>
      {error}
    </form>
  );
}

export function Editor({ post }: { post?: Post }) {
  const { submit, busy, error } = useSubmit();
  return (
    <form method="post" action="/admin/action" onSubmit={submit} className="space-y-6">
      <input type="hidden" name="id" value={post?.id ?? ""} />
      <input type="hidden" name="revision" value={post?.revision ?? ""} />
      <label className="block font-bold text-brand-ink">Title
        <input className={field} dir="auto" name="title" defaultValue={post?.title} required maxLength={160} />
      </label>
      <label className="block font-bold text-brand-ink">Update
        <textarea className={field} dir="auto" rows={10} name="body" defaultValue={post?.body} required maxLength={20000} />
      </label>
      <p className="text-sm">Plain text only. {post ? "Saving a draft keeps the public page unchanged." : "Save your draft to review it before publishing."}</p>
      {error}
      <div className="flex flex-wrap items-center gap-4">
        <button className={button} value="save" disabled={busy}>Save draft</button>
        {post && <button className={button + " bg-brand-iris!"} value="publish" disabled={busy}>
          {post.live ? "Publish changes" : "Publish to /updates"}
        </button>}
        {post?.live && <button className={secondary} value="withdraw" formNoValidate disabled={busy}>Unpublish</button>}
      </div>
    </form>
  );
}
