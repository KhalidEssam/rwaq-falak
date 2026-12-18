"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { contactCopy } from "@/content/contact";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "unsupported">(
    "idle"
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (
      typeof window === "undefined" ||
      !window.isSecureContext ||
      !navigator.clipboard?.writeText
    ) {
      setStatus("unsupported");
      return;
    }

    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
      timerRef.current = window.setTimeout(() => {
        setStatus("idle");
      }, 3000);
    } catch {
      setStatus("unsupported");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--color-outline)] bg-[var(--color-white)] px-5 text-[0.9375rem] font-medium text-[var(--color-ink)]",
          "transition-[background-color,border-color,transform] duration-[var(--duration-fast)] ease-[var(--ease-out)]",
          "hover:border-[var(--color-ink)] hover:bg-[var(--color-surface-subtle)] active:scale-[0.985]"
        )}
      >
        {status === "copied" ? (
          <Check
            aria-hidden="true"
            className="h-4 w-4 text-[var(--color-iris)]"
            strokeWidth={2}
          />
        ) : (
          <Copy aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
        )}
        <span>
          {status === "copied"
            ? contactCopy.details.copiedFeedback
            : contactCopy.details.copyLabel}
        </span>
      </button>

      <p aria-live="polite" className="text-[0.9375rem] text-[var(--color-quiet)]">
        {status === "copied"
          ? contactCopy.details.copiedFeedback
          : status === "unsupported"
            ? contactCopy.details.unsupportedFeedback
            : ""}
      </p>
    </div>
  );
}
