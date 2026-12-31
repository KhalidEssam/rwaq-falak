"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, LogOut } from "lucide-react";

const field =
  "mt-2 block w-full rounded-xl border border-brand-outline bg-white p-3.5 text-base font-medium text-brand-ink outline-brand-iris";
const button =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand-ink px-6 font-bold text-white transition-colors hover:bg-brand-iris disabled:cursor-wait disabled:opacity-60";
const secondary =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold text-brand-iris hover:underline";

export function useDirtyForm() {
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    function warn(event: BeforeUnloadEvent) {
      if (form.current?.hasAttribute("data-dirty")) {
        event.preventDefault();
        event.returnValue = true;
      }
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  return form;
}

export function useSubmit() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const submitter = (event.nativeEvent as SubmitEvent)
      .submitter as HTMLButtonElement;
    const action = submitter?.value;
    if (!action) return;
    const editing = document.querySelector("[data-dirty]");
    if (
      action === "logout" &&
      editing &&
      !window.confirm("Sign out and discard unsaved changes?")
    )
      return;
    if (
      action === "restore" &&
      !window.confirm(
        "Replace unsaved edits with this revision as a new draft? The public copy will stay unchanged.",
      )
    )
      return;
    if (
      action === "withdraw" &&
      !window.confirm(
        "Remove this update from the public page? Only the last saved draft will be kept.",
      )
    )
      return;
    const data = new URLSearchParams();
    new FormData(event.currentTarget).forEach((value, key) =>
      data.append(key, String(value)),
    );
    data.set("action", action);
    setError("");
    setBusy(true);
    try {
      const result = await fetch("/admin/action", {
        method: "POST",
        body: data,
      });
      if (result.ok) {
        if (action === "request") {
          setChecking(true);
          return;
        }
        const { id } = await result.json();
        editing?.removeAttribute("data-dirty");
        if (action === "reorder") {
          window.location.replace("/admin?view=order&done=reorder");
          return;
        }
        window.location.replace(
          id ? `/admin?edit=${id}&done=${action}` : "/admin",
        );
      } else if (result.status === 401) {
        setError(
          action === "verify"
            ? "That code is invalid or expired. Try again."
            : "Please sign in again in another tab, then retry.",
        );
      } else if (result.status === 409) {
        setError(
          action === "reorder"
            ? "The project list changed. Reload the page before reordering again."
            : "This update changed in another tab. Copy your edits and reload the latest version.",
        );
      } else if (result.status === 422) {
        setError("That URL already exists. Choose another slug.");
      } else if (result.status === 413) {
        setError(
          "This entry is too large. Shorten it or simplify the formatting.",
        );
      } else if (result.status === 400) {
        setError(
          "Check the title, URL and body. Use HTTPS links and add a cover before publishing a project.",
        );
      } else {
        setError(
          "We couldn’t complete that request. Wait a minute and try again.",
        );
      }
    } catch {
      setError("Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  return {
    submit,
    busy,
    checking,
    setChecking,
    error: error && (
      <p className="font-medium text-red-800" role="alert">
        {error}
      </p>
    ),
  };
}

export function SignIn() {
  const { submit, busy, error, checking, setChecking } = useSubmit();
  return (
    <form
      method="post"
      action="/admin/action"
      onSubmit={submit}
      className="mt-6 space-y-5"
    >
      <label className="block font-bold text-brand-ink">
        Administrator email
        <input
          className={field}
          type="email"
          autoComplete="email"
          name="email"
          required
          readOnly={checking}
          maxLength={254}
          placeholder="you@company.com"
        />
      </label>
      {checking && (
        <div className="space-y-4">
          <p role="status">
            If you have access, check your inbox and spam folder for a six-digit
            code.
          </p>
          <label className="block font-bold text-brand-ink">
            Sign-in code
            <input
              className={field}
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              required
            />
          </label>
        </div>
      )}
      {error}
      <button
        disabled={busy}
        className={button + " w-full"}
        value={checking ? "verify" : "request"}
      >
        {busy ? "Please wait…" : checking ? "Sign in" : "Send sign-in code"}{" "}
        <ArrowRight size={18} />
      </button>
      {checking && (
        <button
          className={secondary}
          type="button"
          onClick={() => setChecking(false)}
        >
          Request another code
        </button>
      )}
    </form>
  );
}

export function SignOut() {
  const { submit, busy, error } = useSubmit();
  return (
    <form method="post" action="/admin/action" onSubmit={submit}>
      <button className={secondary} disabled={busy} value="logout">
        <LogOut size={17} /> Sign out
      </button>
      {error}
    </form>
  );
}
