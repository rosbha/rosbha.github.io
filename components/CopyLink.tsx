"use client";
import { useState } from "react";
import { Link2, Check } from "lucide-react";

export default function CopyLink() {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard unavailable: do nothing */
    }
  }

  return (
    <button
      onClick={copy}
      aria-label="Copy article link"
      className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
    >
      {done ? <Check size={13} strokeWidth={1.75} aria-hidden /> : <Link2 size={13} strokeWidth={1.5} aria-hidden />}
      <span aria-live="polite">{done ? "Link copied" : "Copy link"}</span>
    </button>
  );
}