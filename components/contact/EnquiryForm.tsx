"use client";

import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { limits, parseEnquiry, topics } from "@/lib/enquiry";
import styles from "./EnquiryForm.module.css";

type Receipt = { reference: string; confirmed: boolean; email: string };

export function EnquiryForm() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const status = useRef<HTMLDivElement>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const input = parseEnquiry(data);
    if (!input) {
      setError("Enter your name, a valid email address and a message before sending.");
      return;
    }
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(35000),
      });
      if (response.status === 429) {
        setError("Please wait a minute before sending another enquiry.");
        return;
      }
      const result = await response.json();
      if (!response.ok || !result.reference) throw new Error();
      setReceipt({ ...result, email: input.email });
      requestAnimationFrame(() => status.current?.focus());
    } catch {
      setError("We couldn’t confirm delivery. Try again or email us directly at info@rwaq.app.");
    } finally {
      setPending(false);
    }
  }

  if (receipt) {
    return (
      <div ref={status} role="status" tabIndex={-1} className={styles.receipt}>
        <Check aria-hidden="true" className="mb-5 size-10 rounded-full bg-[var(--color-lilac)] p-2 text-[var(--color-iris)]" />
        <h2 className="text-3xl tracking-tight">Enquiry sent</h2>
        <p className="body-copy mt-3">
          {receipt.confirmed
            ? <>We sent a confirmation to <strong>{receipt.email}</strong>. You can reply to it with any additional details.</>
            : "Your message went through, but we couldn’t send the confirmation email. There’s no need to submit it again."}
        </p>
        <p className="mt-4 text-sm">Reference {receipt.reference}</p>
        <button type="button" className="editorial-link mt-6" onClick={() => {
          setReceipt(null);
          requestAnimationFrame(() => document.getElementById("contact-name")?.focus());
        }}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className={styles.form} aria-label="Company enquiry" onSubmit={submit} method="post" action="/api/contact">
      <fieldset disabled={pending} className="grid min-w-0 gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label>Your name
            <input id="contact-name" name="name" autoComplete="name" required maxLength={limits.name} dir="auto" />
          </label>
          <label>Email address
            <input name="email" type="email" autoComplete="email" required maxLength={limits.email} />
          </label>
        </div>
        <label>What’s this about?
          <span className="relative block">
            <select name="topic" defaultValue="General enquiry">
              {topics.map(topic => <option key={topic}>{topic}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2" aria-hidden="true" />
          </span>
        </label>
        <label>Message
          <textarea name="message" required maxLength={limits.message} rows={5} dir="auto"
            placeholder="Tell us what you have in mind." />
        </label>
        <div hidden aria-hidden="true">
          <label>Leave this blank<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        {error && <p role="alert" className="text-base font-semibold text-[var(--color-iris-hover)]">{error}</p>}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="submit" className={styles.submit}>
            {pending ? "Sending…" : "Send enquiry"}
            <ArrowUpRight size={19} aria-hidden="true" />
          </button>
          <p className="max-w-[16rem] text-[0.9375rem]">We’ll email you a confirmation and reply to the address above.</p>
        </div>
      </fieldset>
    </form>
  );
}
